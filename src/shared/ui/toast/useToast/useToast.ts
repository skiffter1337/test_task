import { useContext } from "react";
import { ToastContext } from "../ToastProvider/model/context";
import type { ToastContextValue } from "../ToastProvider/model/types";

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

