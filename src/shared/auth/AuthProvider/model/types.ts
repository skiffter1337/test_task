import type { ReactNode } from "react";

export type LoginArgs = {
  username: string;
  password: string;
  persist: boolean;
};

export type AuthContextValue = {
  token: string | null;
  login: (args: LoginArgs) => Promise<void>;
  logout: () => void;
};

export type AuthProviderProps = {
  children: ReactNode;
};

