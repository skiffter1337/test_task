import type { IconProps } from './model/types'

export function IconCaretDown({ title, ...props }: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden={!title} {...props}>
      {title ? <title>{title}</title> : null}
      <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
