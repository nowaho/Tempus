import {type IconName, ICONS} from "shared/types"

export function getIconPath(iconName: IconName) {
  return `${import.meta.env.BASE_URL}Icon/${ICONS[iconName]}`
}

export {type IconName, ICONS} from "shared/types"