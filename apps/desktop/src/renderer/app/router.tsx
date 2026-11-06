  import {ROUTES} from '@ren/shared/model/routes'
  import {createHashRouter} from "react-router-dom"
  import {App} from "../app"

  export const router = createHashRouter([
    {
      element: <App/>,
      children: [
        {
          path: ROUTES.OVERVIEW,
          lazy: () => import("@ren/pages/Overview/Overview.page")
        },
        {
          path: ROUTES.SESSIONS,
          lazy: () => import("@ren/pages/Sessions/Sessions.page")
        },
        {
          path: ROUTES.STATISTICS,
          lazy: () => import("@ren/pages/Statistics/Statistics.page")
        },
        {
          path: ROUTES.ACTIVITIES,
          lazy: () => import("@ren/pages/ActivityPage/Activity.page")
        },
        {
          path: ROUTES.SETTINGS,
          element: <div>Settings</div>
        },
        {
          path: "*",
          lazy: () => import("@ren/pages/NotFound/NotFound.page")
        }
      ]
    }
  ])
