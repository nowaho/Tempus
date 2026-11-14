import { ROUTES } from "@ren/shared/model/routes";
import type { MenuListProps } from "../ui/MenuList";

export const getSidebarMenu = (onStartNow: () => void): MenuListProps[] => [
  {
    title: "Main",
    MenuItemList: [
      {
        type: "nav",
        path: ROUTES.OVERVIEW,
        label: "Overview",
        iconName: "Overview",
      },
      {
        type: "nav",
        path: ROUTES.SESSIONS,
        label: "Sessions",
        iconName: "Timeline",
      },
      {
        type: "nav",
        path: ROUTES.STATISTICS,
        label: "Statistics",
        iconName: "Statistic",
      },
      {
        type: "nav",
        path: ROUTES.ACTIVITIES,
        label: "Activities",
        iconName: "Activities",
      },
    ],
  },
  {
    title: "Tools",
    MenuItemList: [
      {
        type: "btn",
        label: "Start now",
        onClick: onStartNow,
        iconName: "Lightning",
      },
      {
        type: "btn",
        label: "Create record",
        onClick: () => {},
        iconName: "PlusIcon",
      },
    ],
  },
  {
    title: "More",
    MenuItemList: [
      {
        type: "nav",
        path: ROUTES.SETTINGS,
        label: "Settings",
        iconName: "Settings",
      },
    ],
  },
];
