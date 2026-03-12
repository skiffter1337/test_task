import { useState } from "react";
import type { SubmitEventHandler } from "react";
import { useAuth } from '../../shared/auth'
import { IconEyeOff, IconLock, IconLogoMark, IconUser, IconX } from '../../shared/ui/icons'
import { validateLogin, type LoginFieldErrors } from './model'
import styles from './LoginPage.module.scss'

export function LoginPage() {
  const { login } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [persist, setPersist] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState<LoginFieldErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const canClear = username.length > 0

  const onSubmitHandler: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    setApiError(null)

    const nextErrors = validateLogin({ username, password })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    void (async () => {
      try {
        await login({ username: username.trim(), password, persist })
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Ошибка авторизации'
        setApiError(msg)
      } finally {
        setLoading(false)
      }
    })()
  }

  return (
    <div className={styles.page}>
      <div className={styles.card} role="region" aria-label="Авторизация">
        <div className={styles.logo} aria-hidden="true">
          <div className={styles.logoInner}>
            <IconLogoMark  />
          </div>
        </div>

        <h1 className={styles.title}>Добро пожаловать!</h1>
        <p className={styles.subtitle}>Пожалуйста, авторизируйтесь</p>

        <form
          className={styles.form}
          onSubmit={onSubmitHandler}
        >
          <div className={styles.field}>
            <label className={styles.label} htmlFor="login">
              Логин
            </label>
            <div className={styles.inputWrap}>
              <span className={styles.icon} aria-hidden="true">
                <IconUser />
              </span>
              <input
                id="login"
                className={styles.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="test"
                autoComplete="username"
              />
              {canClear ? (
                <button type="button" className={styles.trailingBtn} onClick={() => setUsername('')} aria-label="Очистить">
                  <IconX />
                </button>
              ) : null}
            </div>
            {errors.username ? <div className={styles.error}>{errors.username}</div> : null}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">
              Пароль
            </label>
            <div className={styles.inputWrap}>
              <span className={styles.icon} aria-hidden="true">
                <IconLock />
              </span>
              <input
                id="password"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.trailingBtn}
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Скрыть пароль' : 'Показать пароль'}
              >
                <IconEyeOff />
              </button>
            </div>
            {errors.password ? <div className={styles.error}>{errors.password}</div> : null}
          </div>

          <label className={styles.checkRow}>
            <input type="checkbox" checked={persist} onChange={(e) => setPersist(e.target.checked)} />
            <span>Запомнить данные</span>
          </label>

          {apiError ? <div className={styles.apiError}>{apiError}</div> : null}

          <button className={styles.submit} type="submit" disabled={loading}>
            {loading ? 'Входим...' : 'Войти'}
          </button>

          <div className={styles.divider}>
            <span>или</span>
          </div>

          <div className={styles.bottom}>
            <span className={styles.bottomMuted}>Нет аккаунта? </span>
            <a className={styles.bottomLink} href="#" onClick={(e) => e.preventDefault()} aria-label="Создать аккаунт">
              Создать
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
