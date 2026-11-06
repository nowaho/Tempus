export const ICONS = {
  Activities: 'Trophy.svg',
  Clock: 'Clock.svg',
  CurrentTime: 'Clock.svg',
  Edit: 'Edit.svg',
  Lightning: 'Lightning.svg',
  Overview: 'overview.svg',
  Plugin: 'plug.svg',
  PlusIcon: 'Plus.svg',
  Settings: 'Settings.svg',
  Statistic: 'Statistic.svg',
  Timeline: 'Timeline.svg',
  Trophy: 'Trophy.svg',
  fire: 'fire.svg',
}

export type IconName = keyof typeof ICONS

export function getIconPath(iconName: IconName) {
  return `${import.meta.env.BASE_URL}Icon/${ICONS[iconName]}`
}
