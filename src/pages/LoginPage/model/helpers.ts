import type { LoginFieldErrors } from './types'

export function validateLogin(values: { username: string; password: string }): LoginFieldErrors {
  const e: LoginFieldErrors = {}
  if (!values.username.trim()) e.username = 'Обязательное поле'
  if (!values.password.trim()) e.password = 'Обязательное поле'
  return e
}

