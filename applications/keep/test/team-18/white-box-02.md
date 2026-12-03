# WB-02：打开调色板后，设置复选框的切换被重置

**测试方法：** 白盒。根据 frontend/app.js 中跨功能保留的 ui.openColorNoteId 选择路径，而非随意组合操作。

**需求依据：** requirements/requirements.yaml 第 715-718 行 REQ-5.1，用户可以配置复选框，Save 提交选择，重新打开及刷新后保留已保存值。REQ-2.7 明确提供现有笔记 Background color 按钮。测试没有要求新设置、新颜色或未定义的输入规则。

**代码路径：**

- app.js 第 714-718 行：toggle-settings-menu 清除 openMenuNoteId，但未清除 openColorNoteId。
- 第 658-663 行 openSettings：复制 settingsDraft 并打开对话框，仍未清除调色板状态。
- 第 685-700 行：点击复选框时，closest('[data-action]') 为空；因 openColorNoteId 非空，走关闭菜单并 render() 的分支。
- 第 430-445 行 renderSettings：复选框根据旧 settingsDraft 重建，而不是保留刚刚点击后的 checked。
- 第 666-676 行 saveSettings：从已重置的 DOM 读取旧值并保存。

**与 baseline 的差异：** baseline/REQ-5.1.spec.ts 直接从普通页面打开 Settings，没有打开笔记调色板，因而未触发上述外部点击分支。本测试验证带有遗留调色板状态的设置操作，最终检查保存值，不只检查弹窗。

**前置和复现：**

1. 在 Notes 通过 Take a note 创建 Garden tasks existing [隔离后缀]，内容 Water the herbs，Close。
2. 点击该笔记的 Background color，保持调色板打开。
3. 点击顶部 Settings menu，再选 Settings。
4. 记录 Add new items to the bottom 的当前值，点击复选框一次，期望切换到相反值。
5. 点击 Save，刷新，重新打开 Settings。

**预期：** 相反值成功保存并在刷新后保留。

**实际：** 复选框点击后立即恢复旧值；Save、刷新、重新打开后仍是旧值。实测原值 false，期望 true，实际 false。

**自动化和证据：** white-box.spec.ts 的 WB-02。只通过 UI 操作，使用 click() 触发真实鼠标事件，不使用重试来修复用户的第一次点击。assets/WB-02.json 保存点击后值和重新打开后的值，WB-02.png 保存截图，WB-02-assertion.txt 保存断言。运行方法见 README。

**证据链接：** [截图](assets/WB-02.png) · [采集值](assets/WB-02.json) · [失败断言](assets/WB-02-assertion.txt) · [自动化脚本](white-box.spec.ts)

![WB-02 实际页面](assets/WB-02.png)
