import { getIconPath, type IconName } from '@ren/shared/model/icons.ts'
import { twMerge } from 'tailwind-merge'

export interface IconProps {
  name: IconName
  className?: string
  width?: number
  height?: number
  aspectRatio?: number
}

export function Icon({ name, className = '', width, height, aspectRatio = 1 }: IconProps) {
  const finalWidth = width ?? (height ? height * aspectRatio : 24)
  const finalHeight = height ?? (width ? width / aspectRatio : 24)

  return (
    <img
      src={getIconPath(name)}
      alt={name}
      className={twMerge('shrink-0 max-w-none', className)}
      width={finalWidth}
      height={finalHeight}
    />
  )
}
