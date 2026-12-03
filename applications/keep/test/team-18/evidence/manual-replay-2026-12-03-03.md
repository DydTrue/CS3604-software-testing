# 手工复现日志：用例 03（2026-12-03）

环境：本地 Keep，`http://127.0.0.1:3818/`，Codex in-app browser。

## Run A — 有匹配字符的查询

1. Notes 页面 Search 输入 `s`。
2. 点击 Sidebar 的 Reminders。
3. 检查 Search，值仍为 `s`。
4. 点击 Sidebar 的 Notes。
5. 检查 Search，值已清空；Notes 列表恢复。

## Run B — 无匹配查询

1. Notes 页面 Search 输入 `q7-no-match`。
2. 点击 Sidebar 的 Reminders。
3. 检查 Search，值仍为 `q7-no-match`。
4. 点击 Sidebar 的 Notes。
5. 检查 Search，值已清空；Notes 列表恢复。

判定：两种查询都复现相同的非对称状态变化。REQ-3.2 将 Notes 导航的效果描述为清除标签筛选，没有明确要求同时清空 Search；REQ-4.1 的已有基线场景在选择 Notes 前显式清空 Search。故此问题作为组合状态候选记录，并保留需求解释风险。

证据：页面截图已归档为 [Reminders 中保留查询](03-search-query-reminders.png) 和 [返回 Notes 后查询清空](03-search-query-return-notes.png)。两种查询的输入及导航步骤记录如上。
