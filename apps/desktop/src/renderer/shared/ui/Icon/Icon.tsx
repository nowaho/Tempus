import { getIconPath, type IconName } from '@ren/shared/model/icons'

export interface IconProps {
  name: IconName
  className?: string
  width?: number
  height?: number
}

export function Icon({ name, className = '', width = 24, height = 24 }: IconProps) {
  return (
    <img
      src={getIconPath(name)}
      alt={name}
      className={className}
      width={width}
      height={height}
    />
  )
}
