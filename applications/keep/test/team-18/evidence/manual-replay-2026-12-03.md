# 手工复现日志（2026-12-03）

环境：本地 Keep，`http://127.0.0.1:3818/`，Microsoft Edge / Codex in-app browser。

## 用例 01：REQ-4.1 Unicode 邻接高亮

1. 重载应用，打开 Notes。
2. 搜索框输入 `s`。
3. 观察便签 `Reading plan team18-01`，已保存正文为 `İstanbul`。
4. 结果树显示正文片段 `İs` + `Highlight s`（内容 `s`）+ `anbul`，拼接后为 `İssanbul`。
5. 临时将已有便签正文改为 `AİB`，搜索 `B` 后显示 `AİB` + `Highlight B`（内容 `B`），合成为 `AİBB`。
6. 将该便签正文恢复为 `İstanbul` 并搜索 `s`，确认原始测试状态恢复。

判定：匹配发生在正文中实际存在的 ASCII 字符；现象是高亮后的展示文本变形，不能据此推断持久化内容也被改写。两种变体属于同一缺陷。

## 旧用例 02 候选：REQ-2.5 Trash 恢复（已撤下）

曾观察到重载后 Trash 中没有独立恢复操作，但 REQ-2.5 未明确规定恢复路径。该候选已由更明确、可测量的长标签遮挡问题替换；不再作为活动 PR 用例。现行用例 02 复现见 [manual-replay-2026-12-03-02.md](manual-replay-2026-12-03-02.md)。

## 本轮候选筛查

- REQ-5.1：打开 Settings，确认 `Add new items to the bottom`、`Move checked items to bottom` 及 Save / Cancel 控件存在。没有改动设置，未观察到需求冲突。
- 标签重命名候选此前已撤回：便签仍在重命名后的标签筛选结果中，需求也未要求路由重置。
- 搜索标点、搜索排除已归档便签、归档 Undo、置顶分组等此前检查未发现可确认问题。

截图证据：用例 01 两个变体的图片已归档为 [İstanbul / s](01-unicode-istanbul-search-s.png) 和 [AİB / B](01-unicode-aib-search-b.png)。已撤下的 Trash 候选不属于当前提交用例。其他截图见对应复现日志。
