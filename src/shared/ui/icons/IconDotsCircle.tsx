import type { IconProps } from './model/types'

export function IconDotsCircle({ title, ...props }: IconProps) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden={!title} {...props}>
      {title ? <title>{title}</title> : null}
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" />
      <circle cx="11" cy="16" r="1.6" fill="currentColor" />
      <circle cx="16" cy="16" r="1.6" fill="currentColor" />
      <circle cx="21" cy="16" r="1.6" fill="currentColor" />
    </svg>
  )
}
