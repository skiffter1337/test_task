import type { ReactNode } from 'react'

export type ProductsCardHeaderProps = {
  title: string
  onRefresh: () => void
  onAdd: () => void
  children: ReactNode
}

