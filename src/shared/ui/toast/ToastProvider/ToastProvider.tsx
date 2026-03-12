import { useCallback, useMemo, useRef, useState } from "react";
import { UI } from "../../../config";
import { ToastContext } from "./model/context";
import { uid } from "./model/helpers";
import type { Toast, ToastContextValue, ToastProviderProps } from "./model/types";
import styles from "./ToastProvider.module.scss";

export function ToastProvider({ children }: ToastProviderProps) {
  const [items, setItems] = useState<Toast[]>([]);
  const timeouts = useRef(new Map<string, number>());

  const show = useCallback((message: string) => {
    const id = uid();
    setItems((prev) => [...prev, { id, message }]);
    const t = window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
      timeouts.current.delete(id);
    }, UI.toastMs);
    timeouts.current.set(id, t);
  }, []);

  const value = useMemo<ToastContextValue>(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.host} aria-live="polite" aria-relevant="additions">
        {items.map((t) => (
          <div key={t.id} className={styles.toast} role="status">
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

