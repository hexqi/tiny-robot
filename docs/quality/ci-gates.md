# 重构质量检查

`ci` 工作流的构建和 E2E 检查适用于每个指向 `develop` 的重构 PR。使用 GitHub Actions 的 `build / build` 和 `e2e-test / e2e-test` 作为必过检查。启用检查时核对仓库所属者和目标分支，并保留已有分支规则。

| 检查 | 失败证据 |
| --- | --- |
| 构建、Chat 与 Kit 单测、类型、打包与安装 | Build job 的命令输出和断言 |
| Chromium 组件和端到端、Firefox / WebKit 兼容场景、发布包消费者 | Playwright HTML 报告和失败追踪 |
| Linux Chromium 视觉比较 | Visual report 中的基准图、实际图和差异图 |

汇总 E2E job 要求浏览器和视觉 job 均成功，失败或跳过均无法通过。截图在固定 Playwright 容器内与已提交的 Linux 基准比较。参考截图更新通过视觉测试文档里的生成路径处理，将差异和原因随实现一起审查。

个人 fork 执行同一组质量检查。包预览发布由原仓库的 PR 工作流运行。

## 浏览器兼容口径

Firefox 和 WebKit 跑同一组附件、布局、发送与 QuickAssist 冒烟。Playwright WebKit 会在聚焦原生 QuickAssist 选择触发器时折叠 DOM 选区。该专项的 ESM 与 UMD 两个焦点用例留在 Chromium / Firefox 门禁，WebKit 仍验证原生选区的字数限制、禁用、程序调用与外部触发器的键盘操作。滚动条拖拽验证实际抑制文本选择并恢复宿主样式，WebKit 使用原生支持的 -webkit-user-select。

## 复核门禁

1. 在隔离副本中替换一个 fixture 的视觉状态，使用 `--update-snapshots=none` 运行该场景。确认退出非零并产出差异证据。
2. 核对 E2E 汇总步骤在任一套件失败时返回非零。
3. 从仓库分支设置读取必须通过的 GitHub Actions 检查名，和最新工作流实际报告的检查名逐项核对。
