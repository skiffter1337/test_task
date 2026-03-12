import { Modal } from "../../../../shared/ui/modal";
import type { ProductUpsertModalProps } from './model/types'
import styles from './ProductUpsertModal.module.scss'

export function ProductUpsertModal({ open, title, draft, errors, onChange, onClose, onSubmit }: ProductUpsertModalProps) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Наименование</label>
          <input className={styles.input} value={draft.title} onChange={(e) => onChange({ title: e.target.value })} />
          {errors.title ? <div className={styles.error}>{errors.title}</div> : null}
        </div>

        <div className={styles.grid}>
          <div className={styles.field}>
            <label className={styles.label}>Цена</label>
            <input className={styles.input} value={draft.price} onChange={(e) => onChange({ price: e.target.value })} />
            {errors.price ? <div className={styles.error}>{errors.price}</div> : null}
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Вендор</label>
            <input className={styles.input} value={draft.brand} onChange={(e) => onChange({ brand: e.target.value })} />
            {errors.brand ? <div className={styles.error}>{errors.brand}</div> : null}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Артикул</label>
          <input className={styles.input} value={draft.sku} onChange={(e) => onChange({ sku: e.target.value })} />
          {errors.sku ? <div className={styles.error}>{errors.sku}</div> : null}
        </div>

        <div className={styles.btns}>
          <button className={styles.cancel} type="button" onClick={onClose}>
            Отмена
          </button>
          <button className={styles.submit} type="button" onClick={onSubmit}>
            Сохранить
          </button>
        </div>
      </div>
    </Modal>
  )
}
