# Book Tracker

> Веб-приложение для учёта прочитанных книг  
> Курсовой проект с Т-интенсива

**Демо:** [https://book-tracker-react.netlify.app](https://book-tracker-react.netlify.app)

## Возможности

- Регистрация и авторизация (Firebase Auth)
- Каталог книг с пагинацией
- Добавление книги в личную коллекцию
- Отметка статуса: «Читаю» / «Прочитано»
- Оценка книг с пересчётом среднего рейтинга (Firestore Transactions)
- Профиль пользователя
- Google Analytics

## Стек

| Категория       | Технологии                              |
|-----------------|-----------------------------------------|
| Core            | React 19, TypeScript, Vite              |
| State           | Zustand                                 |
| Backend         | Firebase (Auth + Firestore)             |
| Routing         | React Router 7                          |
| UI              | Tailwind CSS 4, Shadcn/ui, Lucide React |
| Architecture    | Feature-Sliced Design (FSD)             |
| Tools           | Prettier, ESLint, GitLab CI             |

## Архитектура (FSD)
```text
src/
├── app/          # Роутер, провайдеры
├── pages/        # books, book, profile, signin, signup
├── widgets/      # navbar, sign-form
├── features/     # auth
├── entities/     # book, user
└── shared/       # ui, lib, config, hooks
```

## Запуск

```bash
npm install
npm run dev
```

## CI/CD
Проект настроен с GitLab CI:

- Установка зависимостей
- Линтинг (ESLint + TypeScript)
- Форматирование (Prettier)
- Сборка
- Деплой
