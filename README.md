# Test Task: Products (React + TS)

## Запуск

```bash
npm i
npm run dev
```

Открыть `http://localhost:5173`.

## Как войти в аккаунт

Авторизация идёт через DummyJSON:
- `POST https://dummyjson.com/auth/login`

Рабочие тестовые креды (актуально на 12.03.2026):
- `username`: `emilys`
- `password`: `emilyspass`

Если DummyJSON поменяет тестовые данные и снова появится `Invalid credentials`, возьми актуальные логины/пароли из списка пользователей:
- `GET https://dummyjson.com/users`

Поведение чекбокса "Запомнить данные":
- включено: токен хранится в `localStorage`
- выключено: токен хранится в `sessionStorage`

## Как пользоваться

- `/login`: экран авторизации.
- `/products`: список товаров.

## Команды

```bash
npm run lint
npm run build
```

