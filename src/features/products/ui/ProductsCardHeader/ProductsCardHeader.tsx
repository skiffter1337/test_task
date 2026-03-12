import {IconPlusCircle, IconRefresh} from "../../../../shared/ui/icons";
import type {ProductsCardHeaderProps} from './model/types'
import styles from './ProductsCardHeader.module.scss'

export function ProductsCardHeader({ title, onRefresh, onAdd, children }: ProductsCardHeaderProps) {
  return (
    <main className={styles.card}>
      <div className={styles.cardHead}>
        <div className={styles.cardTitle}>{title}</div>
        <div className={styles.actions}>
          <button className={styles.smallBtn} type="button" onClick={onRefresh} aria-label="Обновить">
            <IconRefresh />
          </button>
          <button className={styles.addBtn} type="button" onClick={onAdd}>
            <IconPlusCircle className={styles.addPlus} />
            <span className={styles.addText}>Добавить</span>
          </button>
        </div>
      </div>
      {children}
    </main>
  )
}
