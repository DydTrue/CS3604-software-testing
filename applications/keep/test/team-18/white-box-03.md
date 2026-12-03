# WB-03：设置菜单打开时创建笔记，正文点击丢焦点导致输入未被保存

**测试方法：** 白盒。跟踪 settingsMenuOpen 在进入编辑器时的状态及外部点击 render() 分支，选择“打开设置菜单后创建笔记”的路径。

**需求依据：** requirements/requirements.yaml 第 115-119 行 REQ-2.2，以及第 134-146 行 SCN-REQ-2.2-01：通过 Take a note、Title、Content、Close 创建笔记，保存输入的标题与两行正文 First line、Second line。REQ-1.1 提供 Settings menu。测试使用场景原有英文标题前缀和正文，不扩展字符集或跨页面搜索规则。

**代码路径：**

- frontend/app.js 第 714-718 行：点击 Settings menu，settingsMenuOpen 变为 true。
- 第 749-750 行：Take a note 调用 openEditor(null)，没有关闭设置菜单。
- 第 476-489 行 openEditor：创建草稿并渲染，焦点放在 Title。
- 第 685-700 行：用户点击 Content 时，无 data-action；settingsMenuOpen 为 true，执行关闭菜单和 render()。
- 第 158 行的 render 用 app.innerHTML 替换 DOM。已获得焦点的 textarea 被移除，焦点丢失，随后键盘输入无法进入 Content。
- 第 500-537 行 closeEditor 保存草稿，正文仍为空。

**与 baseline 的差异：** baseline/REQ-2.2.spec.ts 通过 helpers.ts 的 createNote 在无菜单状态下创建笔记，且使用 fill()。本例先打开设置菜单，通过点击正文框后真实键盘输入复现丢焦点；不再用 fill() 或再次点击为应用修复焦点。

**复现步骤：**

1. 在 Notes 点击 Settings menu，只展开菜单，不选择菜单项。
2. 直接点击 Take a note。
3. 编辑器自动聚焦 Title，键入 New note [隔离后缀]。
4. 点击 Content 正文输入框，依次键入 First line、回车、Second line。
5. 点击 Close，检查新笔记正文。

**预期：** 正常点击文本框后能输入两行正文，关闭时保存标题和 First line、Second line。

**实际：** 第一次点击 Content 触发整体重绘，输入框失去焦点；随后键入未进入正文。Close 后创建的笔记标题正确，正文为空。本测试揭露输入流程失败，不声称已有正文被持久化后丢失。

**自动化与证据：** white-box.spec.ts 的 WB-03。使用 page.keyboard.type/press 进行实际键盘输入，无 DOM 注入或状态篡改。assets/WB-03.json 保存关闭前输入框值和保存后正文，WB-03.png 保存截图，WB-03-assertion.txt 保存断言。运行方法见 README。

预期来自仓库需求文本；未声称运行过独立参考系统。


**证据链接：** [截图](assets/WB-03.png) · [采集值](assets/WB-03.json) · [失败断言](assets/WB-03-assertion.txt) · [自动化脚本](white-box.spec.ts)

![WB-03 实际页面](assets/WB-03.png)
