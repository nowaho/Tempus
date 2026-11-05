import "react-router-dom";

export const ROUTES = {
  OVERVIEW: "/",
  SESSIONS: "/sessions",
  SESSION: "/sessions/:sessionId",
  STATISTICS: "/statistics",
  ACTIVITIES: "/activities",
  SETTINGS: "/settings",
} as const;

export type Route = (typeof ROUTES)[keyof typeof ROUTES];

export type PathParams = {
  [ROUTES.SESSION]: {
    sessionId: string
  }
}

declare module "react-router-dom" {
  interface Register {
    Params: PathParams
  }
}
