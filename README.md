# Микроблог • Веб-разработка, продвинутый уровень

Рябева Ирина, ХМНбд-04-24

## Домашнее задание № 1

REST API на Express, TypeScript и PostgreSQL. Реализация находится в ветке `1-microblog-crud`. Авторизация в этой версии не предусмотрена.

## Запуск

1. Установите Node.js 22.18 или новее и выполните `npm ci`.
2. Скопируйте `.env.example` в `.env`. Впишите в `DATABASE_URL` строку подключения к собственной учебной базе PostgreSQL. Порт приложения по умолчанию — 3001.
3. Проверьте адрес базы перед запуском `npm run db:reset`. Команда удаляет таблицы comments, posts и users вместе с данными, создаёт их заново и загружает примеры.
4. Выполните `npm run dev`. Для проверки типов используйте `npx tsc`.

## Маршруты

| Путь | Методы |
| --- | --- |
| /users | GET, POST |
| /users/:id | GET, PATCH, DELETE |
| /posts | GET, POST |
| /posts/:id | GET, PATCH, DELETE |
| /posts/:postId/comments | GET, POST |
| /comments/:id | PATCH, DELETE |

После загрузки примеров запрос ниже вернёт пост Бориса «Заметки про Express» с двумя комментариями в счётчике.

```sh
curl 'http://localhost:3001/posts?authorId=2&q=express&sort=old&page=1&limit=5'
```
