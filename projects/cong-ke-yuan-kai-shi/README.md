# 《从科员开始》进度归档

这是政务系统模拟器《从科员开始》（TapTap 制造）从立项到当前版本的进度快照，由主对话豆包按用户要求打包上传。

## 当前状态
- 版本：**v3.6**（2026-12-24）
- 本轮交付：`v25_s01《汇报名单上换了个名字》` 升格为 3 场景可交互办案（查材料 → 电话核实 → 签批）
- 专项验收：场景案专项 **789/789 PASSED**，v2.5 主回归 **453/453 PASSED**，逻辑回归 **80730/80730 PASSED**
- 项目本地路径：`D:\TapTapMaker\projects\cong-ke-yuan-kai-shi`

## 归档文件
- [`cong-ke-yuan-kai-shi-progress-2026-12-24.zip`](projects/cong-ke-yuan-kai-shi/cong-ke-yuan-kai-shi-progress-2026-12-24.zip)：完整进度包（4,539,483 字节，SHA256 `bf258e03937a2098efab656ae36fb4a9acf2fdecb3c303005f1d5218ad21b413`）
- [`验收记录_v3.6.md`](projects/cong-ke-yuan-kai-shi/验收记录_v3.6.md)：最新验收记录
- 压缩包包含：`docs/`（59 份文档）、`scripts/`、`tools/`、`assets/`、`.project/`、`AGENTS.md`、`CLAUDE.md`、`dist/acceptance`、`dist/evidence`、`dist/validation`、`dist/validate-v31-*`、`dist/screens/v3.5-*`（v3.6 未改 UI，沿用最新截图）、`cong-ke-yuan-progress`。

## 迭代记录（文档概要）
- v0.1–v0.7：月度循环、事件库、职级与能上能下/升降机制、战线与身份卡
- v0.8–v1.0：事件扩容、首个可玩 Demo、手机适配、GPT-6.3 外审整改
- v1.2–v1.5：季度经营与限期整改、后果链、条线规则试点
- v2.0–v2.5：竞品同款月循环、The Official's Path 对齐、外审校准、事件精修、首局叙事精修
- v2.6–v3.5：政务协同办公系统、场景案卷、会务主案与快件、轻量办案快件、应急场景样板案、常规月场景案与游戏思维逻辑
- v3.6：常规月场景案《汇报名单上换了个名字》升格（3 场景、3 材料、2 人、2 联系对象、6 分支）

## 主要文档
- `docs/Demo说明.md`
- `docs/UI主题画风设计_v2.4_GPT63.md`
- `docs/event_pack_spec.md`
- `docs/仕途战线图谱_v0.8_16条战线与128张身份卡.md`
- `docs/升降机制方案_v0.7_任期考核与能上能下.md`
- `docs/场景化改造方案_v3.0_GPT63.md`
- `docs/外审式复评_v1.4_按GPT63口径.md`
- `docs/外审意见_v0.9_GPT63.md`
- `docs/外审意见_v1.2_GPT63.md`
- `docs/外审意见_v2.1_GPT63.md`
- `docs/外审材料_v0.9_GPT63审稿包.md`
- `docs/外审材料_v1.2_GPT63审稿包.md`
- `docs/外审材料_v2.1_GPT63审稿包.md`
- `docs/审查与提分自评_v3.0_GPT63逻辑.md`
- `docs/审查记录_v0.7.2.md`
- `docs/审查记录_v0.7.3_玩法体检与岗位实感.md`
- `docs/审查记录_v0.7.4_二轮玩法bug修复.md`
- `docs/对标拆解_v0.8_TheOfficialsPath怎么玩与改造清单.md`
- `docs/对标方案_v0.8_对标TheOfficialsPath的TapTap制造打法.md`
- `docs/深度逆向_TheOfficialsPath玩法与交互实现.md`
- `docs/游戏思维逻辑_v1.0_GPT6.3.md`
- `docs/爆款潜质评估_v2.3_GPT63.md`
- `docs/爆款潜质评估材料_v2.3_GPT63.md`
- `docs/玩法调研_v0.7_决策后账与岗位机会.md`
- `docs/现实依据_v0.4.md`
- `docs/真人盲测提纲_v1.2.md`
- `docs/真人盲测提纲_v1.3.md`
- `docs/真人盲测提纲_v1.4.md`
- `docs/真实素材_v0.4.md`
- `docs/竞品对照修改方案_v2.4_GPT63.md`
- `docs/试玩反馈回应_v2.4_GPT63.md`
- `docs/逆向设计_v0.9_通用模拟器模板与同题材映射.md`
- `docs/验收记录_v0.2.md`
- `docs/验收记录_v0.3.md`
- `docs/验收记录_v0.5.md`
- `docs/验收记录_v0.6.md`
- `docs/验收记录_v0.7.1.md`
- `docs/验收记录_v0.7.2.md`
- `docs/验收记录_v0.7.md`
- `docs/验收记录_v0.8.0_P0.md`
- `docs/验收记录_v0.9.0_事件扩容与仕途闭环.md`
- `docs/验收记录_v1.0.0_外审整改.md`
- `docs/验收记录_v1.1.0_全方面优化.md`
- `docs/验收记录_v1.2.0_后果链与战线版.md`
- `docs/验收记录_v1.3.0_季度经营与限期整改版.md`
- `docs/验收记录_v1.4.0_季度资源与风险平衡版.md`
- `docs/验收记录_v1.5.0_条线规则试点版.md`
- `docs/验收记录_v2.0.0_竞品同款月循环版.md`
- `docs/验收记录_v2.1.0_竞品对齐补齐版.md`
- `docs/验收记录_v2.2.0_外审校准版.md`
- `docs/验收记录_v2.3.0_事件精修版.md`
- `docs/验收记录_v2.5_首局叙事精修版.md`
- `docs/验收记录_v2.6_政务协同办公系统.md`
- `docs/验收记录_v3.0_场景案卷.md`
- `docs/验收记录_v3.1_会务主案与快件.md`
- `docs/验收记录_v3.3_轻量办案快件.md`
- `docs/验收记录_v3.4_应急场景样板案.md`
- `docs/验收记录_v3.5_常规月场景案与游戏思维逻辑.md`
- `docs/验收记录_v3.6_v25_s01常规月场景案.md`
