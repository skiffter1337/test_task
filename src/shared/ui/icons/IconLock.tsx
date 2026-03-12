import type { IconProps } from './model/types'

export function IconLock({ title, ...props }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden={!title} {...props}>
      {title ? <title>{title}</title> : null}
      <path
        d="M7.5 10V8.3A4.5 4.5 0 0 1 12 3.8a4.5 4.5 0 0 1 4.5 4.5V10"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M6.4 10h11.2A2.4 2.4 0 0 1 20 12.4v5.2A2.4 2.4 0 0 1 17.6 20H6.4A2.4 2.4 0 0 1 4 17.6v-5.2A2.4 2.4 0 0 1 6.4 10Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  )
}
