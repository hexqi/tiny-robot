# TinyRobot 重构前兼容与验收清单

基线来源为 Vue 实现提交 `2c1cd4db7`。迁移前以通过质量门禁并记录下来的提交、发布包和截图为准。根入口的 41 个组件按实现计数，`Tr*` 别名与同名短导出归为同一行。`Layout` 的组合成员也是独立入口。 [组件根入口](../../packages/components/src/index.ts) · [Vue 子路径构建](../../packages/components/vite.config.ts) · [Chat 入口](../../packages/chat/src/index.ts) · [Vanilla 入口](../../packages/components/src/vanilla/index.ts)

## 公共契约

- **消费方式。** 保留现有命名导入、`Tr*` 注册名与支持的按需子路径，核查 `app.use`、组合成员、CSS 入口与类型声明。对已公开但仍是占位实现的 `Conversations` 保留导入与挂载行为，产品能力由独立需求定义。
- **参数和事件。** 对照各组件的公开文档与类型冻结 accepted props、默认值、受控 model、事件参数及顺序、插槽参数与公开实例方法。用宿主接受更新、拒绝更新、外部替换数据等真实场景校验。公开默认项须以当前组件的实际行为为准。
- **样式和交互。** 保留文档中的主题变量、类名和挂载边界，以及键盘、焦点、ARIA、触屏、滚动与清理契约。用画面、可访问性和交互测试分别验证。
- **依赖。** 以发布包的 dependencies、peerDependencies、package exports 和 engines 为事实来源。基线的具体解析版本与最低承诺版本分别验证。对旧版依赖失败应记录症状、受影响版本和兼容决定。
- **迁移判定。** 本批所有支持场景有可重复的验证。批准的契约调整记录旧行为、新行为、影响的入口与用例。已知缺口在对应组件迁移前闭环。

## 根组件

「已有」列列出 2026-12-05 审计基线上的代表性证据。「补齐」列说明迁移前还要锁定的行为。源码和文档给出完整接口，下面按用户可观察的行为列验收案例。

| 组件 | 必须保持的行为 | 已有 | 补齐 |
| --- | --- | --- | --- |
| Attachments | `items` 受控更新、类型匹配、状态和动作 payload。预览、下载与删除受禁用状态约束。 | [远程和本地附件 E2E](../../packages/test/src/attachments) | picture/card/auto、失败重试、动作与禁用、换行。本地预览及下载在目标浏览器验证。 |
| Bubble | 消息、角色、插槽与原始索引、renderer 优先级、空/错误/流式状态。 | [Bubble CT](../../packages/test/component/bubble) | 混合 Markdown/图片/工具与亮暗色的代表场景。 |
| BubbleList | 分组与跨消息索引、跟随、手动滚动及 `scrollToBottom`。 | [Bubble CT](../../packages/test/component/bubble) | 流式时图片增高、保留当前阅读位置和触屏滚动。 |
| BubbleProvider | 嵌套隔离、renderer 选择与合并、事件向上转发。 | [Bubble CT](../../packages/test/component/bubble) | 多层动态切换、自定义 renderer 清理。 |
| Container | show/fullscreen、标题与操作/正文/footer 插槽、关闭事件。 | [Container E2E](../../packages/test/src/container) | 窄屏全屏与主题变量、关闭后焦点。 |
| Anchor | 当前项、搜索、跳转事件、焦点、浮层不超界。 | [Anchor CT](../../packages/test/component/anchor) | 触屏，多实例及深色提示。 |
| Conversations | 根入口的别名、注册名称与当前占位渲染。 | 占位实现 | 包导入与挂载 smoke。 |
| DragOverlay | 拖拽浮层随目标、全屏样式与自定义 slot。 | Chat 有独立的拖放事件用例 | 按目标定位，滚动以后重定位，移除后清理。 |
| DropdownMenu | click/hover/manual、点击事件、Teleport、键盘和返回焦点。 | [Dropdown CT](../../packages/test/component/dropdown-menu) | 视口翻转、滚动容器、窄屏叠层与主题。 |
| Feedback | 来源显示与展开、操作/动作限制、溢出、自定义图标与事件。 | 文档示例 | 来源和溢出项的点击、外部关闭和键盘。 |
| History | 分组、选中、操作菜单、重命名确认与取消、焦点。 | [History CT](../../packages/test/component/history) | 长列表与长标题、窄屏主题及触摸。 |
| IconButton | 原生 button 属性、图标、size/svgSize、rounded。 | [Chat CT](../../packages/test/component/chat) 间接执行 | 独立的尺寸、点击、禁用、焦点状态。 |
| Layout | 区域插槽、侧栏 dock/drawer、浮动状态与事件、滚动和主题变量。 | [Layout E2E](../../packages/test/src/layout) | 触屏与取消拖动、多个宿主组合、视觉。 |
| LayoutProxyScrollbar | 公共和组合两种入口、拖动同步、scrollTarget 更换与销毁恢复。 | [Layout E2E](../../packages/test/src/layout) | 独立调用、触屏和目标替换。 |
| LayoutAsideToggle | 公共和组合两种入口、侧栏受控请求、`isOpen` 插槽。 | [Layout E2E](../../packages/test/src/layout) | 两入口等价、焦点与 aria 状态。 |
| ModelSelector | 搜索分组、禁用项跳过、受控值/面板请求、字段与宿主定位。 | [ModelSelector CT](../../packages/test/component/model-selector) | 发布包消费，亮暗主题和真实 IME。 |
| Prompt | 文案、图标、徽章和禁用的点击语义。 | 文档示例 | 独立挂载的视觉与交互。 |
| Prompts | 列表布局、item-click payload、footer、换行和禁用项。 | Chat 有装配入口 | 点击、响应布局与自定义项。 |
| Sender | 巡检单/多行、输入/提交/清空/停止、结构化数据、模板、建议、提及、附件与 slots。 | [Sender CT](../../packages/test/component/sender) · [Sender E2E](../../packages/test/src/sender) | alwaysShowSubmit、真实 IME、移动软键盘及粘贴。 |
| SenderCompat | 旧 props 和事件到当前 Sender 的映射、模板、插槽、旧 ref 方法。 | 文档示例 | 独立兼容套件和旧 submit 参数。 |
| SuggestionPills | showAll、hover/always、expand/scroll、自动滚入与 click-outside。 | 文档示例 | 受控回写、溢出、窄屏。 |
| SuggestionPillButton | item、自定义默认和 icon 插槽及真实点击。 | 文档示例 | payload、长文本与键盘。 |
| SuggestionPopover | click/manual、分组、加载和空态、插槽、打开关闭和 item-click。 | 文档示例 | 事件顺序、移动端定位、选中组与遮罩。 |
| ThemeProvider | 目标容器、亮暗与系统模式、主题覆盖、持久化和恢复。 | [主题 CT](../../packages/test/component/theme-provider) | 嵌套与浮层继承、多宿主和主题截图。 |
| Welcome | 标题描述、align、图标和 footer。 | [Welcome CT](../../packages/test/component/welcome) | 长文案、窄屏与暗色。 |
| McpServerPicker | 旧 tab、市场筛选与搜索、添加/删除、插件和工具启停、activeCount。 | 文档示例 | 旧入口 payload、loading/empty 和弹窗、抽屉、固定模式。 |
| McpAddForm | 旧 form/code 值回填、校验、confirm 与 cancel。 | 文档示例 | 模式切换与 payload、错误态。 |
| McpExtensionForm | form/code 受控、字段校验、值转换、焦点与提交。 | [MCP 表单 CT](../../packages/test/component/mcp-extension-form) | 窄屏、主题、键盘与编辑组合。 |
| McpExtensionDetail | 元数据、工具列表、开关请求、空态及独立控件标签。 | [MCP 详情 CT](../../packages/test/component/mcp-extension-detail) | 长列表、详情切换和只读。 |
| SkillImportForm | 目录/归档/链接、限制、异步取消与结果、confirm/cancel。 | [Skill 导入 CT](../../packages/test/component/skill-import-form) | 原生浏览器文件入口、窄屏错误态。 |
| SkillExtensionDetail | 文件编辑、读取与下载、未保存切换、增删改和树导航。 | [Skill 详情 CT](../../packages/test/component/skill-extension-detail) | 弹窗与焦点、依赖兼容、文件树截图。 |
| ExtensionManager | tabs、安装分区、筛选、列表动作事件、受控状态和空态。 | [ExtensionManager CT](../../packages/test/component/extension-manager) | 组合业务流、主题和长期列表。 |
| ExtensionCard | 展示、主次动作、受控点击和弹出层。 | [ExtensionManager CT](../../packages/test/component/extension-manager) | hover/disabled/loading、截断和暗色。 |
| ExtensionCardGrid | 独立命名出口、排序、各类默认值优先级、空态、插槽和事件。 | [ExtensionManager CT](../../packages/test/component/extension-manager) | 不同断点和键盘入口。 |
| ActionButton | 尺寸、活跃状态、图标和 tooltip。 | [Sender CT](../../packages/test/component/sender) | 独立入口、禁用和焦点。 |
| SubmitButton | 有效输入可发送，loading 时切换到停止，从上下文接收可用状态。 | [Sender CT](../../packages/test/component/sender) | 默认组和独立使用、空值可见与附件、超限、停止组合。 |
| ClearButton | 依 Sender 上下文清空内容，通知宿主并返回编辑焦点。 | [Sender CT](../../packages/test/component/sender) | 自定义配置、禁用与受控拒绝。 |
| UploadButton | 文件选择、数量/大小限制与禁用。 | [Sender CT](../../packages/test/component/sender) | 取消、重选、焦点与叠加附件。 |
| VoiceButton | 录制、停止、文本输出、拦截与卸载清理。 | [Sender CT](../../packages/test/component/sender) | 真实浏览器能力缺失与拒绝、录制外观。 |
| WordCounter | 字素计数、显示配置、超限并恢复。 | [Sender CT](../../packages/test/component/sender) | 窄屏和与发送状态联动。 |
| DefaultActionButtons | 组合默认操作、布局中的切换和上下文。 | [Sender CT](../../packages/test/component/sender) | 单/多行、alwaysShowSubmit、独立导出与覆盖配置。 |

## 其他 UI 入口与关联边界

| 入口 | 必须保持的行为与复核 |
| --- | --- |
| TrChat | 发布包的公共导入、发送到流式与停止、编辑、重试、会话隔离，以及 MCP/Skill 扩展。组合场景核对设置回调、异常和焦点。 [Chat CT](../../packages/test/component/chat) |
| TrChatUI | 受控消息/模型/布局、输入与消息插槽、工具动作、历史、扩展侧栏、滚动根切换。使用真实消费包与定制 renderer 验证。 [Chat CT](../../packages/test/component/chat) |
| QuickAssist | `@opentiny/tiny-robot/vanilla` 的 createQuickAssist、独立样式、UMD/IIFE/ESM、选区、编辑器接管和恢复、宿主主题/CSP。 [QuickAssist E2E](../../packages/test/quick-assist) |
| Vanilla 主题 | 颜色模式、主题变量优先级、样式加载次序、iframe 和清理。 [Vanilla Theme E2E](../../packages/test/vanilla-theme) |
| vDropzone | 文件类型/数量/大小、禁用、错误 payload 和绑定与解绑。与 DragOverlay 分别断言。 |
| ActionGroup | `dist/action-group/index.js` 默认导出。点击和更多溢出、关闭、插槽、键盘。 |
| ActionGroupItem | 同一子路径命名导出。slot 以及 name/label 对父组布局和事件的传递。 |
| BasePopper | `dist/base-popper/index.js` 默认导出。公开定位、挂载、滚动更新、外部点击和卸载。DropdownMenu 有组合证据。 |
| FlowLayoutButtons | `dist/flow-layout-buttons/index.js` 默认导出。溢出、重新排布、受控选中与事件。 |
| BubbleRenderers | 冻结 AskUser、Box、Error、Image、Loading、Markdown、Reasoning、Text、Tool、ToolRole、Tools 的映射和渲染入口。每个代表场景核对可见结果、事件和空/错误分支。 [渲染器导出](../../packages/components/src/bubble/renderers/allRenderers.ts) |
| MCP 扩展存储及适配器 | 公共 storage、WebMCP、composite 接口，持久化、身份、并发、坏数据、工具结果与错误。 [MCP 存储 CT](../../packages/test/component/mcp-extension-storage) · [WebMCP CT](../../packages/test/component/webmcp) |

## 推荐的验收记录

每个迁移 PR 在描述中列出组件、原基线提交、通过的功能与视觉场景、浏览器和依赖环境、发布包验证结果，以及已评审的差异。合并前用同一数据和公开体验分别验证现有 Vue 实现与候选实现。图片更新与行为变更在 PR 中注明原因。真实输入法、触屏和文件选择场景附执行环境与观察结果。

| 持续维护工作 | 追踪 |
| --- | --- |
| 稳定现有 Vue 测试 | [Issue #4](https://github.com/hexqi/tiny-robot/issues/4) |
| 补齐功能和交互回归 | [Issue #5](https://github.com/hexqi/tiny-robot/issues/5) |
| 建立视觉和无障碍基线 | [Issue #6](https://github.com/hexqi/tiny-robot/issues/6) |
| 验证真实消费者 | [Issue #7](https://github.com/hexqi/tiny-robot/issues/7) |
| 接入合并门禁 | [Issue #8](https://github.com/hexqi/tiny-robot/issues/8) |
