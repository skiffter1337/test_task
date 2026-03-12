import type { IconProps } from './model/types'

export function IconPlus({ title, ...props }: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden={!title} {...props}>
      {title ? <title>{title}</title> : null}
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
