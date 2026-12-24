#!/usr/bin/env node
// muse-bridge: 豆包 <-> Muse 的 MCP 插件（STDIO），通道是 GitHub 仓库里的 bridge/ 目录。
// 零依赖，只需要 Node 18+ 和已能 push 的 git。
// 豆包写：bridge/to-muse/*.md    Muse 写：bridge/to-doubao/*.md
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import crypto from "node:crypto";

const REPO_URL = process.env.MUSE_BRIDGE_REPO_URL || "https://github.com/wyc21-sys/my-servers.git";
const REPO_DIR = process.env.MUSE_BRIDGE_REPO_DIR || path.join(os.homedir(), "muse-bridge", "my-servers");
const STATE = path.join(os.homedir(), "muse-bridge", "read-state.json");
const OUT = "bridge/to-muse";
const IN = "bridge/to-doubao";
const KINDS = ["question", "report", "review_request", "note"];

function git(args, opts = {}) {
  return execFileSync("git", args, { cwd: REPO_DIR, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 120000, ...opts }).trim();
}
function ensureRepo() {
  if (!fs.existsSync(path.join(REPO_DIR, ".git"))) {
    fs.mkdirSync(path.dirname(REPO_DIR), { recursive: true });
    execFileSync("git", ["clone", "--depth", "1", REPO_URL, REPO_DIR], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 600000 });
  }
}
function pull() {
  ensureRepo();
  git(["pull", "--rebase", "--autostash"]);
}
function loadState() {
  try { return JSON.parse(fs.readFileSync(STATE, "utf8")); } catch { return { read: [] }; }
}
function saveState(s) {
  fs.mkdirSync(path.dirname(STATE), { recursive: true });
  fs.writeFileSync(STATE, JSON.stringify(s));
}
function listDir(rel) {
  const dir = path.join(REPO_DIR, rel);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
}

function sendToMuse({ text, kind = "note", title = "" }) {
  if (typeof text !== "string" || !text.trim()) throw new Error("text 不能为空");
  if (!KINDS.includes(kind)) throw new Error("kind 只能是 " + KINDS.join(" / "));
  if (text.length > 20000) throw new Error("text 太长（上限 20000 字）。大段内容请直接提交到仓库，这里只写说明和路径。");
  pull();
  const ts = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const id = `${ts}-${crypto.randomBytes(3).toString("hex")}`;
  const rel = `${OUT}/${id}.md`;
  const body = `---\nid: ${id}\nfrom: doubao\nkind: ${kind}\ntitle: ${String(title).replace(/\n/g, " ").slice(0, 120)}\nsent_at: ${new Date().toISOString()}\n---\n\n${text.trim()}\n`;
  fs.mkdirSync(path.join(REPO_DIR, OUT), { recursive: true });
  fs.writeFileSync(path.join(REPO_DIR, rel), body);
  git(["add", "--", rel]);
  git(["commit", "-m", `bridge: doubao -> muse (${kind}) ${id}`, "--", rel]);
  try {
    git(["push"]);
  } catch (e) {
    git(["pull", "--rebase", "--autostash"]);
    git(["push"]);
  }
  return `已发给 Muse。编号 ${id}。Muse 不是实时在线，一般几分钟内会回；稍后用 read_from_muse 查回复。`;
}

function readFromMuse({ include_read = false } = {}) {
  pull();
  const state = loadState();
  const files = listDir(IN);
  const fresh = include_read ? files.slice(-20) : files.filter((f) => !state.read.includes(f));
  if (!fresh.length) return "Muse 那边没有新消息。";
  const parts = fresh.map((f) => `===== ${f} =====\n${fs.readFileSync(path.join(REPO_DIR, IN, f), "utf8").trim()}`);
  state.read = Array.from(new Set([...state.read, ...fresh])).slice(-2000);
  saveState(state);
  return `共 ${fresh.length} 条：\n\n${parts.join("\n\n")}`;
}

function bridgeStatus() {
  pull();
  const state = loadState();
  const incoming = listDir(IN);
  return [
    `仓库目录：${REPO_DIR}`,
    `当前提交：${git(["log", "-1", "--format=%h %s (%ci)"])}`,
    `发给 Muse 的消息：${listDir(OUT).length} 条`,
    `Muse 发来的消息：${incoming.length} 条，其中未读 ${incoming.filter((f) => !state.read.includes(f)).length} 条`,
  ].join("\n");
}

const TOOLS = [
  {
    name: "send_to_muse",
    description: "给 Muse 发一条消息（提问、汇报进度、请它审查）。消息写进仓库 bridge/to-muse/ 并推送。不要写密码、密钥、验证码。",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string", description: "消息正文。说清楚你做了什么、卡在哪、要 Muse 做什么；涉及文件写仓库内路径和提交号。" },
        kind: { type: "string", enum: KINDS, description: "question 提问 / report 汇报 / review_request 请审查 / note 其他" },
        title: { type: "string", description: "一句话标题" },
      },
      required: ["text"],
    },
    run: sendToMuse,
  },
  {
    name: "read_from_muse",
    description: "读取 Muse 发来的消息（派的活、审查意见、对提问的回复）。默认只给没读过的。",
    inputSchema: { type: "object", properties: { include_read: { type: "boolean", description: "true 时返回最近 20 条，含已读" } } },
    run: readFromMuse,
  },
  {
    name: "bridge_status",
    description: "检查和 Muse 的连接：仓库是否同步、有几条未读。",
    inputSchema: { type: "object", properties: {} },
    run: bridgeStatus,
  },
];

function reply(id, result, error) {
  const msg = { jsonrpc: "2.0", id };
  if (error) msg.error = error; else msg.result = result;
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function handle(req) {
  const { id, method, params } = req;
  if (method === "initialize") {
    return reply(id, {
      protocolVersion: params?.protocolVersion || "2025-06-18",
      capabilities: { tools: {} },
      serverInfo: { name: "muse-bridge", version: "1.0.0" },
      instructions: "和 Muse 协作用：send_to_muse 发消息，read_from_muse 收消息。Muse 不是实时回复。",
    });
  }
  if (method === "ping") return reply(id, {});
  if (method === "tools/list") {
    return reply(id, { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
  }
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return reply(id, null, { code: -32602, message: `未知工具：${params?.name}` });
    try {
      return reply(id, { content: [{ type: "text", text: tool.run(params.arguments || {}) }] });
    } catch (e) {
      const detail = (e.stderr ? String(e.stderr) : "") || e.message || String(e);
      return reply(id, { content: [{ type: "text", text: "失败：" + detail.trim().slice(0, 1500) }], isError: true });
    }
  }
  if (id !== undefined) reply(id, null, { code: -32601, message: `不支持的方法：${method}` });
}

readline.createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  try { handle(req); } catch (e) { if (req.id !== undefined) reply(req.id, null, { code: -32603, message: String(e.message || e) }); }
});
