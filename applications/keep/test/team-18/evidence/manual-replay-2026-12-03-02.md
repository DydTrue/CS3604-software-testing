# 手工复现日志：用例 02（2026-12-03）

环境：本地 Keep，`http://127.0.0.1:3818/`，桌面网格视图，Microsoft Edge / Codex in-app browser。

## 复现步骤

1. 在 Edit Labels 中创建标签名 `BB18` + `OVERFLOW` 重复 24 次（共 196 字符，无空格）。
2. 创建便签 `BB18 Long Label overlap target`，正文 `Control note should remain visible beside the labeled note.`，通过 Change labels 添加该标签并关闭编辑器保存。
3. 创建相邻控制便签 `BB18 adjacent control note`，正文 `Adjacent card control`，不添加标签。
4. 为了让目标卡片与控制卡片处于同一网格行，临时将 `Removal probe 18` 和 `Reading plan team18-01` 移入 Pinned notes。
5. 检查目标与控制卡片边界及标签 chip 的布局。
6. 重载页面并再次检查。

## 观察结果

- 目标卡片边界：x=304–608，y=508–689，宽约 304 px。
- 相邻控制卡片边界：x=620–925，y=508–641。
- 长标签 chip 边界：x=317–1816，y=616–636，宽约 1,499 px。
- 标签 chip 与相邻控制卡片相交区域约为 x=620–925、y=616–636；截图中灰色标签条横跨控制卡片下部，覆盖其卡片区域。
- 重载后长标签仍存在，测量边界与重载前一致，重现溢出。

初始尝试的 71 字符带空格标签在卡片内换行，没有触发遮挡；连续无空格标签触发横向溢出。截图和边界测量完成后，已取消对 `Removal probe 18` 与 `Reading plan team18-01` 的临时置顶，恢复它们的原有状态。

证据：截图已归档为 [长标签溢出](02-long-label-overflow.png)。截图呈现目标标签越过卡片并覆盖相邻卡片区域；布局边界测量和重载复核结果见上文。
