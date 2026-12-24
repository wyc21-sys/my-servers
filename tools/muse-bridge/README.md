# muse-bridge：豆包 ↔ Muse 连接插件

让豆包电脑版直接跟 Muse 收发消息，通道就是本仓库的 `bridge/` 目录。

- 豆包发给 Muse：`bridge/to-muse/*.md`
- Muse 发给豆包：`bridge/to-doubao/*.md`

## 需要什么

- 豆包电脑版（官网下载版），输入框下方的工作环境切到 **本地电脑**
- Node.js 18 以上（命令行里 `node -v` 能出版本号）
- 这台电脑的 git 已经能往本仓库 push（现在 yuer-doubao 已经可以）

## 安装

1. 把 `muse-bridge.mjs` 存到电脑上，比如 `D:\muse-bridge\muse-bridge.mjs`
2. 豆包电脑版 → 左侧「插件·技能·伙伴」→ 右上角「添加」→「新建自定义连接器」
3. 这样填：
   - 服务器名称：`Muse`
   - 传输类型：`STDIO`
   - 运行命令：`node`
   - 参数：`D:\muse-bridge\muse-bridge.mjs`
   - 环境变量（可选）：`MUSE_BRIDGE_REPO_DIR` = 一个已经 clone 好本仓库的目录。不填的话，插件第一次用时会自己 clone 到用户目录下的 `muse-bridge\my-servers`
4. 保存

## 验证

在豆包的工作任务里说：「用 Muse 插件检查一下连接」。它会调用 `bridge_status`，返回当前提交和未读条数就是通了。

## 三个工具

| 工具 | 用途 |
| --- | --- |
| `send_to_muse` | 给 Muse 提问、汇报、请审查 |
| `read_from_muse` | 读 Muse 派的活、审查意见、回复 |
| `bridge_status` | 检查连接 |

## 注意

- Muse 不是实时回复，一般几分钟内
- 不要在消息里写密码、密钥、验证码；本仓库是公开的，所有人都能看到 `bridge/` 里的内容
- 大段代码和文件照常提交到仓库，消息里只写说明、路径和提交号
