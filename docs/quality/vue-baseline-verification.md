# Vue 重构基线复核

以 `2c1cd4db7` 为起点。此分支的测试夹具、Skill 弹窗兼容修复和锁文件共同作为后续 Vue 基线。在比较依赖版本时，使用独立临时安装，对同一源码重复运行 Skill 详情组件测试。

| 项目 | 基线 |
| --- | --- |
| 包管理器 | pnpm 10.34.5，使用 `pnpm install --frozen-lockfile` |
| CI Node | Node.js 22；当前本机验证用 Node.js 24.19.0 |
| 浏览器 | Playwright 1.62.0 与配套 Chromium |
| Vue | 3.5.41，由工作区覆盖固定 |
| TinyVue | 锁定 3.22.1；浏览器兼容抽查另测 3.20.0 与 3.32.0 |

## 用例和结果

- 组件与 Chat/Kit/SVG 依赖构建成功。CT 与 QuickAssist 两套 fixture 类型检查通过。
- Skill 详情 30 条组件测试在 TinyVue 3.20.0 和 3.32.0 上各通过一次。锁定版本 3.22.1 同样通过这组用例。弹窗以实际的名称与 `dialog` 角色断言，不依赖 CSS 查询替代语义。
- 针对 Chat 编辑的过期确认、滚动根切换两个原不稳定场景，四 worker 分别重复 12 次，共 24 条通过。官方 CI 中编辑项首次失败发生在 Playwright CT 更新夹具 props，现通过夹具中的会话按钮触发相同状态变化。滚动用例先让目标滚动容器完成重绑和布局回调，再模拟向上阅读。
- Chat 210 条单测通过。Kit 426 条通过、1 条既有跳过，另有 5 条类型用例通过。
- fork 的冷缓存 CI 触发过 GitHub Contents API 限流。Skill 测试夹具改为下载同一固定提交的原始文件，冷缓存下载结果与之前样本逐文件一致，再次运行命中缓存。
- 固定解析只约束 TinyRobot 工作区。消费者仍需按发布包声明的依赖范围验证。

## 复跑

```sh
pnpm install --frozen-lockfile
pnpm build:components
pnpm -F tiny-robot-test type-check:ct
pnpm -F tiny-robot-test type-check:quick-assist
pnpm -F @opentiny/tiny-robot-chat test
pnpm -F @opentiny/tiny-robot-kit test
pnpm -F @opentiny/tiny-robot-kit test:types
pnpm -F tiny-robot-test exec playwright test -c playwright-ct.config.ts component/skill-extension-detail/SkillExtensionDetail.spec.ts
pnpm -F tiny-robot-test exec playwright test -c playwright-ct.config.ts component/chat/ChatBubbleActions.spec.ts component/chat/ChatRendererScroll.spec.ts --grep 'controlled edit ignores|changing the scroll root invalidates' --repeat-each=12 --workers=4
```

macOS 可在上述 Playwright 命令前指定现有的匹配版本缓存。基线变更时记录测试提交、环境、命令、失败和重试，锁文件变更与行为变化分别审核。
