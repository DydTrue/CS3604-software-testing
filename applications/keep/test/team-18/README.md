# Keep · Team 18

## 团队信息

- 组号：18（Dyd-true）
- 组员：罗浩冬、杨九龙、费文博
- 测试对象：Keep
- 团队分支：team-18/keep-tests

## 用例索引


| 编号 | 方法 | 文档 | 需求 | 结果与状态 |
| --- | --- | --- | --- | --- |
| WB-01 | 白盒 | [搜索改写标题大小写](white-box-01.md) | REQ-4.1、REQ-2.2 | 已复现：Study 显示为 study；增加搜索生效期间完整标题的断言 |
| WB-02 | 白盒 | [设置复选框被重置](white-box-02.md) | REQ-5.1，前置 REQ-2.7 | 已复现：调色板遗留状态触发重绘，设置切换未保存 |
| WB-03 | 白盒 | [正文输入丢失焦点](white-box-03.md) | REQ-2.2，前置 REQ-1.1 | 已复现：设置菜单打开后进入编辑器，首次点击正文丢焦点，后续输入未接收 |
| BB-01 | 黑盒 | [Unicode 邻接高亮](black-box-01.md) | REQ-4.1 | 有历史证据；Unicode 输入是否属于明确需求范围待确认 |
| BB-02 | 黑盒 | [长标签越界遮挡](black-box-02.md) | REQ-3.1、REQ-2.8 | 有历史证据；196 字符无空格输入及布局预期的需求依据待确认 |
| BB-03 | 黑盒 | [返回 Notes 清空查询](black-box-03.md) | REQ-3.2、REQ-4.1 | 有历史证据；导航是否必须保留查询未被需求明确规定 |


## 目录

```text
applications/keep/test/team-18/
├── README.md
├── white-box-01.md
├── white-box-02.md
├── white-box-03.md
├── white-box.spec.ts
├── black-box-01.md
├── black-box-02.md
├── black-box-03.md
├── assets/       白盒截图、采集值、断言
└── evidence/     黑盒原始截图及人工复现日志
```

## 白盒自动化运行

依赖：已部署的白盒工具环境（Node.js 22.12+、工具依赖 @playwright/test 及 Chromium）；Keep 本身无第三方依赖。


在仓库根目录执行：

```powershell
node tools/whitebox-demo/cli.mjs run --app keep --source frontend/app.js --new-test test/team-18/white-box.spec.ts
```

或打开已经启动的白盒工具 http://127.0.0.1:4100/，进入 Keep，导入 test/team-18/white-box.spec.ts 为新增测试，选择 frontend/app.js 后评测三个用例。


## 人工复现与证据

白盒用例可按各文档人工操作。WB-02 需保持调色板未关闭再进入 Settings，只点击一次复选框；WB-03 需保持设置菜单展开再创建笔记，只点击一次正文输入框，随后正常键盘输入，不能用 fill() 自动聚焦替代。

黑盒用例依各自文档人工复现，未提供黑盒自动化脚本。
