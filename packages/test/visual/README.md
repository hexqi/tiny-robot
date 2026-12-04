# TinyRobot 视觉基线

基准图从重构前的 Vue 与 Vanilla 实现生成，源码起点为 `2c1cd4db72deca07851524c27d31a85d43069e44`。测试使用现有组件 fixture，通过鼠标或键盘进入目标状态，再比较截图并验证关键的角色、焦点和几何行为。

## 运行和更新

在仓库根目录安装锁定的依赖并运行 `pnpm build:components`。视觉测试使用 Playwright 1.62.0 的 Chromium Headless Shell。快照路径包含操作系统和 CPU 架构，每个环境比较自己的基线。

- `darwin-arm64` 从 macOS 26.5.1 采集。
- `linux-x64` 从 CI 的 `mcr.microsoft.com/playwright:v1.62.0-noble` 镜像采集。同一运行完成基准生成及只读复测，共 9 个场景和 13 张参考图。 [Linux 采集与复测](https://github.com/hexqi/tiny-robot/actions/runs/47392965341)

```sh
pnpm -F tiny-robot-test exec playwright test -c playwright-visual.config.ts --update-snapshots=none
```

采集已确认的 UI 变更时，在同一平台运行目标场景。

```sh
pnpm -F tiny-robot-test exec playwright test -c playwright-visual.config.ts --grep ModelSelector --update-snapshots=changed
```

评审时对照 Git 中修改的基准图和 `visual/playwright-report` 中的预期图、实际图与差异图。失败截图、视频和 trace 位于 `visual/test-results`。日常 CI 固定使用比较模式，画面变更通过单独的基准图差异接受。

测试固定视口、设备像素比、语言、时区、主题和宿主字体栈，等待字体就绪后隐藏编辑光标并屏蔽截图动画。每张图使用零个超阈值像素的预算。更改浏览器、基础镜像或字体后，先复核渲染环境再更新基准图。

## 已收录场景

| 场景                 | 截图与交互                                               |
| -------------------- | -------------------------------------------------------- |
| ModelSelector        | 窄屏浅色/深色、选中与禁用选项、搜索焦点、Escape 恢复焦点 |
| Sender               | 空输入、可发送与加载、编辑器焦点、发送状态               |
| Bubble               | 窄内容区长 Markdown、代码区域键盘焦点与横向滚动          |
| Layout               | 窄屏抽屉、键盘触发和展开状态                             |
| Chat                 | 窄屏双角色消息与输入区                                   |
| SkillExtensionDetail | 未保存文件切换弹窗、操作可用、视口约束和键盘放弃修改     |
| QuickAssist          | 原生拖选后的浅色/深色触发器与浮层、输入框焦点            |

## 后续补齐的画面

每个新增场景可以复用现有 fixture，并给稳定状态起一个独立的截图名。以下画面仍需在对应组件重构前补齐。

| 区域       | 待补画面                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 容器与历史 | Container、Anchor、History、DropdownMenu、IconButton、Welcome 基态及常用展开/空态                                                                                                           |
| 附件与输入 | Attachments、DragOverlay、SenderCompat、Prompt/Prompts、SuggestionPills、SuggestionPillButton、SuggestionPopover 的基态、溢出和禁用态。补 Sender 操作按钮的可选插槽、按钮独立配置与计数边界 |
| 消息与反馈 | BubbleList、BubbleProvider、反馈和富消息渲染器的空态、图片、错误、工具与聚焦态                                                                                                              |
| 布局与主题 | LayoutAsideToggle、LayoutProxyScrollbar、ThemeProvider 的独立状态，以及浮窗拖拽后的定位和主题作用域                                                                                         |
| 扩展       | ExtensionManager、ExtensionCard、ExtensionCardGrid、McpServerPicker、McpAddForm、McpExtensionForm、McpExtensionDetail、SkillImportForm 的基态、弹层、校验和长内容                           |
| 子路径组件 | ActionGroup、ActionGroupItem、BasePopper、FlowLayoutButtons 的独立宿主画面                                                                                                                  |
| 占位项     | Conversations 目前是占位模板，待明确正式 UI 后选定场景                                                                                                                                      |
