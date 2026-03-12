import { useMemo, useState } from "react";
import { dummyLogin } from "../../api";
import { AuthContext } from "./model/context";
import { clearToken, readToken, writeToken } from "./model/helpers";
import type { AuthContextValue, AuthProviderProps, LoginArgs } from "./model/types";

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() => readToken());

  const value = useMemo<AuthContextValue>(() => {
    return {
      token,
      login: async ({ username, password, persist }: LoginArgs) => {
        const res = await dummyLogin({ username, password });
        writeToken(res.accessToken, persist);
        setToken(res.accessToken);
      },
      logout: () => {
        clearToken();
        setToken(null);
      },
    };
  }, [token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

