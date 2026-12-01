# Local database: main process and preload

Activities and sessions are stored in SQLite inside the Electron main process. The preload script is the only bridge the renderer uses to reach that database. The renderer never opens the file and never imports `better-sqlite3`.

## Processes

```text
renderer  →  window.electron.db  →  preload (ipcRenderer.invoke)
                                         ↓
                                   main (ipcMain.handle)
                                         ↓
                                   SQLite  userData/tempus.db
```

| Piece | Path |
| --- | --- |
| Database client and schema | `src/main/shared/db/client.ts` |
| Page size and page math | `src/main/shared/db/pagination.ts` |
| Activity queries | `src/main/entities/activity/model/repository.ts` |
| Session queries | `src/main/entities/session/model/repository.ts` |
| IPC handlers | `src/main/entities/*/ipc/` |
| Handler registration | `src/app/main/ipc-handlers.ts` |
| Preload bridge | `src/app/preload/db.ts` |
| Channel contract | `src/shared/ipc/db.ts` |
| Record and page types | `src/shared/types/db.ts` |

`src/app/main/index.ts` calls `registerIpcHandlers()` before the window opens, and `closeDb()` on `will-quit`.

## Database file

`getDb()` opens `tempus.db` under `app.getPath("userData")` on first use and keeps one connection. The schema runs on that first open:

- `journal_mode = WAL`
- `foreign_keys = ON`
- `activities` — id, name, icon, optional color, description, planned and total minutes, `created_at`
- `sessions` — id, nullable `activity_id`, title, description, pause duration, start, pause, and end timestamps
- `sessions.activity_id` references `activities(id)` with `ON DELETE SET NULL`
- indexes on `sessions.activity_id` and `sessions.started_at`

Deleting an activity leaves its sessions in place and clears their activity link.

## IPC channels

Preload forwards each method with `ipcRenderer.invoke`. Main handles the same channel name.

| Preload call | Channel |
| --- | --- |
| `db.activities.getAll(page?)` | `db:activities:getAll` |
| `db.activities.getById(id)` | `db:activities:getById` |
| `db.activities.create(dto)` | `db:activities:create` |
| `db.activities.update(id, dto)` | `db:activities:update` |
| `db.activities.delete(id)` | `db:activities:delete` |
| `db.sessions.getAll(page?)` | `db:sessions:getAll` |
| `db.sessions.getById(id)` | `db:sessions:getById` |
| `db.sessions.create(dto)` | `db:sessions:create` |
| `db.sessions.update(id, dto)` | `db:sessions:update` |
| `db.sessions.delete(id)` | `db:sessions:delete` |

`src/app/preload/index.ts` exposes this object as `window.electron` through `contextBridge`. The object matches `ElectronApi` in `src/shared/ipc/api.ts`.

## Pagination

`getAll` for activities and sessions takes an optional 1-based `page`. `PAGE_SIZE` is 15 (`src/shared/types/db.ts`). A missing page, `0`, a negative number, or a non-integer becomes page 1.

The handler counts the table, then reads one page with `LIMIT` and `OFFSET`. Activities are ordered by `created_at DESC`. Sessions are ordered by `started_at DESC`. A session row includes its activity through a left join, or `null` when the activity was removed.

Both lists return the same shape:

```ts
{
  data: ActivityRecord[], // or SessionRecord[]
  pages: {
    page: 1,
    perPage: 15,
    total: 42,
    totalPages: 3,
  },
}
```

`pages.total` is the number of rows in the table, not the number of rows in `data`. An empty table returns `data: []` and `totalPages: 0`. A page past the end returns `data: []` and still reports the requested `page` with the real `total` and `totalPages`.

`getById`, `create`, `update`, and `delete` are not paged. `create` and `update` return the stored record. `delete` returns `true` when a row was removed.
