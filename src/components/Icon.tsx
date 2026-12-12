import { ICONS, type IconName } from '../lib/icons'

type Props = {
  name: IconName
  className?: string
  strokeWidth?: number
  title?: string
}

export function Icon({ name, className = '', strokeWidth = 1.6, title }: Props) {
  return (
    <span
      className={`ic ${className}`.trim()}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
      dangerouslySetInnerHTML={{
        __html: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`,
      }}
    />
  )
}
