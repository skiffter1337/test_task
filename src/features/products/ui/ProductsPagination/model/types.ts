export type ProductsPaginationProps = {
  from: number
  to: number
  total: number
  pages: number[]
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

