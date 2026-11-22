import type { IconName } from "@/shared/model/icons";

export type Activity = {
   id: string
   name: string
   icon: IconName
   color?: string;
   description?: string
   plannedMinutes?: number
   totalMinutes?: number
   createdAt?: string
}


