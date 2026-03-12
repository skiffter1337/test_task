import { IconSearch } from "../../../../shared/ui/icons";
import type { ProductsTopBarProps } from './model/types'
import styles from './ProductsTopBar.module.scss'

export function ProductsTopBar({ title, query, onQueryChange }: ProductsTopBarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.title}>{title}</div>

      <div className={styles.search}>
        <span className={styles.searchIcon} aria-hidden="true">
          <IconSearch />
        </span>
        <input
          className={styles.searchInput}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Найти"
          aria-label="Поиск товаров"
        />
      </div>
    </header>
  )
}
