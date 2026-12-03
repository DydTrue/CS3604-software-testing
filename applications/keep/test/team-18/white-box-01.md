# WB-01：不区分大小写的搜索改写可见标题

**方法和设计依据：** 白盒。`frontend/app.js:285-298` 的 `highlightContent` 用小写字符串查找，命中时在第 295 行输出 `esc(q)`，没有输出原始匹配片段。选取查询 `st` 与原始标题 `Study schedule` 的大小写差异，执行 `idx !== -1` 分支，再验证完整标题。

**需求：** REQ-4.1 的不区分大小写匹配和匹配文字高亮；REQ-2.2 的已保存标题显示。搜索是筛选与高亮，不是编辑操作，预期展示原始标题，并将其中 `St` 高亮。需求依据为 requirements.yaml；未运行独立参考系统。

**与已有测试差异：** baseline/REQ-4.1.spec.ts 同样用 `st` 搜索，但只检查命中、排除及高亮片段 `/^st$/i`，不会发现可见标题变成小写。此用例增加完整、区分大小写的标题断言，不能仅把它描述为新增搜索关键词。

**前置与步骤：**

1. 从 Notes 用 Take a note 创建 `Study schedule `，内容 `Math on Monday`，Close 保存。
2. 在 Search 输入 `st`。
3. 观察该笔记的标题按钮文字，保持搜索词不清空。

**预期：** 标题仍为 `Study schedule `，其中 `St` 高亮。

**实际：** 标题显示为 `study schedule `，大写 `S` 被查询词中的小写 `s` 替代；可访问名称仍为原始标题。是显示损坏，没有证据表明持久化标题被改写。

**自动化：** white-box.spec.ts 中 `WB-01`。检查标题按钮的完整文字，而不是检查 aria-label。运行方式见 README。证据见 assets/WB-01.json 和 assets/WB-01.png。

**证据链接：** [截图](assets/WB-01.png) · [采集值](assets/WB-01.json) · [失败断言](assets/WB-01-assertion.txt) · [自动化脚本](white-box.spec.ts)

![WB-01 实际页面](assets/WB-01.png)
