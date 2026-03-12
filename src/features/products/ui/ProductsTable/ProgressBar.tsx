import styles from './ProductsTable.module.scss'

export function ProgressBar() {
  return (
    <div className={styles.progress} aria-hidden="true">
      <div className={styles.progressInner} />
    </div>
  )
}

