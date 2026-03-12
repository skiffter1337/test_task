import type { Product, SortKey, SortOrder } from '../../../model'

export type ProductsTableProps = {
  products: Product[]
  loading: boolean
  error: string | null
  sortKey: SortKey
  sortOrder: SortOrder
  onSort: (key: Exclude<SortKey, null>) => void
  onEdit: (p: Product) => void
}

