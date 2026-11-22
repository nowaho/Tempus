# Tempus Desktop

Run `npm run dev` from `apps/desktop` to start Vite and Electron. Use `npm run build` to check and build the React renderer, `npm run transpile:electron` to build main and preload, or `npm run dist:win` to package both builds for Windows.

## Source layout

```text
src/
  app/
    main/       Electron lifecycle and BrowserWindow setup
    preload/    Context bridge running before React
    renderer/   HTML and React entry points
  main/
    features/   Native behavior, including the window IPC handlers
  renderer/
    app/        React shell, Redux store, routes, and global styles
    pages/      Route-level screens and their local code
    widgets/    UI blocks such as the sidebar and recent sessions
    features/   User actions such as starting or controlling a focus session
    entities/   Domain models and reusable UI for activities and sessions
    shared/     Renderer-only utilities, UI primitives, and IPC adapters
  shared/
    ipc/        Channel names and types shared across Electron processes
```

Use `#/` for main-process code, `@/` for renderer code, and `shared/` for contracts available to both processes and preload. The renderer-only shared layer is imported as `@/shared/`.

Within the renderer, slices can import from lower layers. Import another slice through its `index.ts` and use relative imports within a slice. The session entity uses the activity entity's explicit `@x/session` entry for the activity type and fixtures. Page-only forms live with their screens.

When someone clicks the maximize button, the top menu calls the renderer IPC adapter. The adapter calls `window.electron.menu.toggleMaximize()`, which preload exposes via Electron's context bridge. Preload sends the shared channel to the native window handler. The handler acts on the window associated with the sender, and window state updates travel back through the bridge.

Vite resolves aliases while bundling main and preload. It emits preload as a single CommonJS file so it can load inside Electron's sandbox. The main build loads that file relative to its own location, including when the application is packaged.

[Feature-Sliced Design for Electron](https://fsd.how/docs/guides/tech/with-electron/) · [Electron process model](https://www.electronjs.org/docs/latest/tutorial/process-model)
