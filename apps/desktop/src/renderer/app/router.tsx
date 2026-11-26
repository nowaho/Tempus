  import {ROUTES} from '@/shared/model/routes'
  import {createHashRouter} from "react-router-dom"
  import {App} from "../app"

  export const router = createHashRouter([
    {
      element: <App/>,
      children: [
        {
          path: ROUTES.OVERVIEW,
          lazy: () => import("@/pages/Overview")
        },
        {
          path: ROUTES.SESSIONS,
          lazy: () => import("@/pages/Sessions")
        },
        {
          path: ROUTES.STATISTICS,
          lazy: () => import("@/pages/Statistics")
        },
        {
          path: ROUTES.ACTIVITIES,
          lazy: () => import("@/pages/ActivityPage")
        },
        {
          path: ROUTES.SETTINGS,
          lazy: () => import("@/pages/Settings")
        },
        {
          path: "*",
          lazy: () => import("@/pages/NotFound")
        }
      ]
    }
  ])
