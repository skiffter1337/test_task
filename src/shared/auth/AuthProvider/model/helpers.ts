import { AUTH_TOKEN_KEY } from "./constants";

export function readToken(): string | null {
  const local = localStorage.getItem(AUTH_TOKEN_KEY);
  if (local) return local;
  const session = sessionStorage.getItem(AUTH_TOKEN_KEY);
  if (session) return session;
  return null;
}

export function writeToken(token: string, persist: boolean) {
  if (persist) {
    sessionStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  }
}

export function clearToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
}

