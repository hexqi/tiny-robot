# Published package consumer baseline

This suite prepares release manifests and packs the publishable packages with the same helpers as the npm and pnpm install check. It installs the resulting tarballs into a temporary application outside the pnpm workspace. The application type-checks the installed root entries and the typed Vanilla subpath, then Vite builds and serves a production bundle. The browser verifies Layout compound component identity and its JavaScript deep import, global registration, CSS, and interactive Chat behavior.

From the repository root:

```sh
pnpm build:components
pnpm -F tiny-robot-test exec playwright test -c playwright-consumer.config.ts
```

The setup downloads normal dependencies from the npm registry on a cold cache. Browser scenarios use a local, deterministic SSE response with Chat's OpenAI-compatible provider and a fake MCP adapter. They cover progressive output, stop, regeneration after interruption and failure, editing, history switching, file selection and attachment payload, Skill selection and prompt injection, and one local MCP tool call followed by the automatic continuation.

The HTML report is written to `package-consumer/playwright-report` under the test package. The first failure includes a browser screenshot and trace. The setup includes TypeScript checks for the root and Vanilla public types. The current package exposes `dist/layout/index.js` as a JavaScript subpath without a companion declaration, so the subpath check runs as JavaScript. Browser coverage uses Chromium. The fake provider and adapter exercise integration through public APIs; real services, tool transports, and live provider authentication are outside this fixture.

## Performance probe

The probe mounts an installed Chat UI with 300 fixed alternating user and assistant messages. Each iteration verifies the editor is present, scrolls through four offsets, and verifies the scroll host and editor disappear after unmount. It measures once for warm-up and then attaches five recorded samples to the Playwright performance test as `package-consumer-performance`.

Record baseline and candidate on the same machine, browser, viewport, and power state. Compare the median and spread for mount, scroll, and unmount. The measurements include frame scheduling, so their values are a local reference. The test asserts successful operations and finite timings.

Recorded on 2026-12-05 with macOS 26.5.1 arm64, Node 24.19.0, Playwright 1.62.0, Chromium 151.0.7922.34, and a 1280 × 720 viewport. All five runs measured a 14,666 px scroll range.

| Operation                                       |   Median |          Range |
| ----------------------------------------------- | -------: | -------------: |
| Chat and editor mount plus two animation frames | 250.2 ms | 239.3–254.5 ms |
| Scroll through four positions                   | 109.2 ms | 105.9–143.5 ms |
| Chat unmount plus one animation frame           |  14.2 ms |   10.9–26.9 ms |
