# Tempus Desktop

Run `npm run dev` from `apps/desktop` to start Vite and Electron together. Renderer edits use Vite HMR. Main edits restart Electron, and preload edits reload the renderer. Use `npm run build` to type-check and build all three entry points, `npm run preview` to open the built app, or `npm run dist:win` to build and package the Windows app.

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

`electron.vite.config.ts` configures the three processes with `electron-vite`. The development server passes its URL to main through `ELECTRON_RENDERER_URL`. Preload is built as a single CommonJS file so it can load inside Electron's sandbox. The main build loads that file relative to its own location, including when the application is packaged.

The local SQLite store, its IPC channels, and the preload bridge are described in [docs/main-preload-db.md](docs.local/main-preload-db.md).

[Feature-Sliced Design for Electron](https://fsd.how/docs/guides/tech/with-electron/) · [Electron process model](https://www.electronjs.org/docs/latest/tutorial/process-model)
