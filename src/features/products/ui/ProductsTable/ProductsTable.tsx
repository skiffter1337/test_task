import { useEffect, useMemo, useRef, useState } from "react";
import { formatRub } from "../../../../shared/lib";
import { IconDotsCircle, IconPlus } from "../../../../shared/ui/icons";
import { ProgressBar } from "./ProgressBar";
import type { ProductsTableProps } from "./model/types";
import styles from "./ProductsTable.module.scss";

export function ProductsTable({ products, loading, error, sortKey, sortOrder, onSort, onEdit }: ProductsTableProps) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const headerRef = useRef<HTMLInputElement | null>(null);

  const visibleSelectedIds = useMemo(() => {
    if (selectedIds.size === 0) return selectedIds;
    const allowed = new Set(products.map((p) => p.id));
    const next = new Set<number>();
    let changed = false;
    for (const id of selectedIds) {
      if (allowed.has(id)) next.add(id);
      else changed = true;
    }
    return changed ? next : selectedIds;
  }, [products, selectedIds]);

  const allSelected = products.length > 0 && products.every((p) => visibleSelectedIds.has(p.id));
  const someSelected = visibleSelectedIds.size > 0 && !allSelected;

  useEffect(() => {
    if (!headerRef.current) return;
    headerRef.current.indeterminate = someSelected;
  }, [someSelected]);

  const setAll = (checked: boolean) => {
    setSelectedIds((prev) => {
      if (products.length === 0) return prev;
      if (!checked) return new Set();
      return new Set(products.map((p) => p.id));
    });
  };

  const setOne = (id: number, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className={styles.tableWrap}>
      {loading ? <ProgressBar /> : null}
      <table className={styles.table}>
        <thead>
          <tr className={styles.thRow}>
            <th className={styles.thCheck}>
              <input
                ref={headerRef}
                className={styles.checkbox}
                type="checkbox"
                checked={allSelected}
                onChange={(e) => setAll(e.target.checked)}
                aria-label="Выбрать все"
              />
            </th>
            <th className={styles.thName}>Наименование</th>
            <th>Вендор</th>
            <th>Артикул</th>
            <th className={styles.thClickable} onClick={() => onSort("rating")}>
              Оценка
              {sortKey === "rating" ? (
                <span className={styles.sortMark} aria-hidden="true">
                  {sortOrder === "asc" ? "↑" : "↓"}
                </span>
              ) : null}
            </th>
            <th className={styles.thClickable} onClick={() => onSort("price")}>
              Цена, ₽
              {sortKey === "price" ? (
                <span className={styles.sortMark} aria-hidden="true">
                  {sortOrder === "asc" ? "↑" : "↓"}
                </span>
              ) : null}
            </th>
            <th className={styles.thActions} />
          </tr>
        </thead>
        <tbody>
          {error ? (
            <tr>
              <td className={styles.empty} colSpan={7}>
                {error}
              </td>
            </tr>
          ) : products.length === 0 ? (
            <tr>
              <td className={styles.empty} colSpan={7}>
                Ничего не найдено
              </td>
            </tr>
          ) : (
            products.map((p) => {
              const ratingBad = p.rating < 3;
              const isSelected = visibleSelectedIds.has(p.id);
              return (
                <tr key={p.id} className={styles.row}>
                  <td className={isSelected ? `${styles.tdCheck} ${styles.tdCheckSelected}` : styles.tdCheck}>
                    <input
                      className={styles.checkbox}
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => setOne(p.id, e.target.checked)}
                      aria-label={`Выбрать ${p.title}`}
                    />
                  </td>
                  <td>
                    <div className={styles.nameCell}>
                      <img className={styles.thumb} src={p.thumbnail} alt="" />
                      <div>
                        <div className={styles.nameTitle}>{p.title}</div>
                        <div className={styles.nameSub}>{p.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className={styles.tdVendor}>{p.brand ?? "—"}</td>
                  <td className={styles.tdSku}>{p.sku ?? "—"}</td>
                  <td className={styles.tdRating}>
                    <span className={ratingBad ? styles.ratingBad : undefined}>{p.rating.toFixed(1)}/5</span>
                  </td>
                  <td className={styles.tdPrice}>{formatRub(p.price)}</td>
                  <td className={styles.tdActions}>
                    <div>
                      <button className={styles.plusBtn} type="button" aria-label="Действие">
                        <IconPlus />
                      </button>
                      <button className={styles.dotsBtn} type="button" aria-label="Меню" onClick={() => onEdit(p)}>
                        <IconDotsCircle />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
