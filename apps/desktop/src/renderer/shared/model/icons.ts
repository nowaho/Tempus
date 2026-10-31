export const ICONS = {
  Activities: 'Activities.svg',
  Clock: 'Clock.svg',
  CurrentTime: 'CurrentTime.svg',
  Edit: 'Edit.svg',
  Lightning: 'Lightning.svg',
  Overview: 'Overview.svg',
  Plugin: 'Plugin.svg',
  PlusIcon: 'PlusIcon.svg',
  Settings: 'Settings.svg',
  Statistic: 'Statistic.svg',
  Timeline: 'Timeline.svg',
  fire: 'fire.svg',
}

export type IconName = keyof typeof ICONS

export function getIconPath(iconName: IconName) {
  return `${import.meta.env.BASE_URL}icons/${ICONS[iconName]}`
}