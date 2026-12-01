import type { DbApi } from "./db";
import type { WindowMenuApi } from "./window";

export interface ElectronApi {
  menu: WindowMenuApi;
  db: DbApi;
}
