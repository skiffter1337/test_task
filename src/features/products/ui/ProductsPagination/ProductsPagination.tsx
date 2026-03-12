import { IconChevronLeft, IconChevronRight } from "../../../../shared/ui/icons";
import type { ProductsPaginationProps } from './model/types'
import styles from './ProductsPagination.module.scss'

export function ProductsPagination({ from, to, total, pages, page, totalPages, onPageChange }: ProductsPaginationProps) {
  return (
    <div className={styles.footer}>
      <div className={styles.meta}>
        Показано {from}-{to} из {total}
      </div>
      <div className={styles.pager} aria-label="Пагинация">
        <button className={styles.pageArrow} onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
          <IconChevronLeft />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            className={p === page ? styles.pageBtnActive : styles.pageBtn}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
        <button className={styles.pageArrow} onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
          <IconChevronRight />
        </button>
      </div>
    </div>
  )
}
