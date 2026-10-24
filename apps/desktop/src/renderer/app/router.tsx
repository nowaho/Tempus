  import {ROUTES} from '@ren/shared/model/routes'
  import {createBrowserRouter} from "react-router-dom"
  import {App} from "../app"

  export const router = createBrowserRouter([
    {
      element: <App/>,
      children: [
        {
          path: ROUTES.OVERVIEW,
          element: <div>Overview</div>
        },
        {
          path: ROUTES.TIMELINE,
          element: <div>Timeline</div>
        },
        {
          path: ROUTES.STATISTICS,
          element: <div>Statistics</div>
        },
        {
          path: ROUTES.ACTIVITIES,
          element: <div>Activities</div>
        },
        {
          path: ROUTES.SETTINGS,
          element: <div>Settings</div>
        }
      ]
    }
  ])