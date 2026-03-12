import type { ReactNode } from "react";

export type Toast = {
  id: string;
  message: string;
};

export type ToastContextValue = {
  show: (message: string) => void;
};

export type ToastProviderProps = {
  children: ReactNode;
};

