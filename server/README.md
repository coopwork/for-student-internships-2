# 🚀 Fake Backend

JSON Server + JWT + Роли + Загрузка картинок

---

## Быстрый старт

```bash
npm install
npm run dev
```

Сервер запустится на **http://localhost:3001**

---

## Тестовые аккаунты

| Email | Пароль | Роль |
|-------|--------|------|
| admin@test.com | 123456 | admin |
| user@test.com | 123456 | user |

---

## AUTH эндпоинты (без токена)

### POST /auth/login
```json
// Body
{ "email": "admin@test.com", "password": "123456" }

// Response
{
  "token": "eyJ...",
  "user": { "id": 1, "email": "admin@test.com", "name": "Admin", "role": "admin" }
}
```

### POST /auth/register
```json
// Body
{ "email": "new@test.com", "password": "123456", "name": "Новый пользователь" }

// Response 201
{
  "token": "eyJ...",
  "user": { "id": 1700000000000, "email": "new@test.com", "name": "Новый пользователь", "role": "user" }
}
```

### GET /auth/me   🔒
```
Headers: Authorization: Bearer <token>

Response: { "id": 1, "email": "...", "name": "...", "role": "..." }
```

### PATCH /auth/me  🔒
```json
// Headers: Authorization: Bearer <token>
// Body (любое из полей)
{ "name": "Новое имя", "password": "новый_пароль" }
```

---

## UPLOAD эндпоинты 🔒 (admin only)

### POST /upload/image
```
Headers: Authorization: Bearer <token>  (admin)
Body:    multipart/form-data
  field: image  (файл)
Query:  ?folder=products  (опционально)

Response 201:
{
  "url": "/uploads/products/1700000000-123456789.jpg",
  "filename": "1700000000-123456789.jpg",
  "originalName": "photo.jpg",
  "size": 204800,
  "mimetype": "image/jpeg"
}
```

### POST /upload/images  (несколько файлов)
```
field: images  (до 10 файлов)

Response 201:
{
  "files": [
    { "url": "/uploads/products/...", ... },
    { "url": "/uploads/products/...", ... }
  ]
}
```

**Доступные форматы:** jpeg, png, webp, gif, svg  
**Максимум:** 5MB на файл

---

## API эндпоинты 🔒 (все требуют токен)

> GET — доступен всем (user + admin)  
> POST / PUT / PATCH / DELETE — только admin

### Базовые операции

| Метод | URL | Описание |
|-------|-----|----------|
| GET | /api/products | Все продукты |
| GET | /api/products/1 | Продукт по ID |
| POST | /api/products | Создать |
| PUT | /api/products/1 | Обновить полностью |
| PATCH | /api/products/1 | Обновить частично |
| DELETE | /api/products/1 | Удалить |

---

## Query параметры для фильтрации и сортировки

### Фильтрация по полю
```
GET /api/products?category=phones
GET /api/products?price=999
GET /api/products?role=admin  (для users)
```

### Полнотекстовый поиск (по всем полям)
```
GET /api/products?search=iphone
GET /api/products?q=apple
```

### Диапазон значений
```
GET /api/products?price_gte=500&price_lte=1500
GET /api/products?stock_gte=10
```

### Поиск по подстроке в поле
```
GET /api/products?name_like=iphone
GET /api/products?category_like=phone
```

### Сортировка
```
GET /api/products?_sort=price&_order=asc
GET /api/products?_sort=createdAt&_order=desc
GET /api/products?_sort=price,name&_order=desc,asc  (мультисортировка)
```

### Пагинация
```
GET /api/products?_page=1&_limit=10

// В заголовке ответа:
X-Total-Count: 100
```

### Комбинация
```
GET /api/products?category=phones&price_gte=500&_sort=price&_order=asc&_page=1&_limit=10
```

### Вложенные ресурсы
```
GET /api/products?_embed=reviews   (если есть коллекция reviews с productId)
GET /api/orders?_expand=user       (подтянуть связанного пользователя)
```

---

## Добавление новых ресурсов

Просто добавь коллекцию в `db.json`:
```json
{
  "users": [...],
  "products": [...],
  "reviews": [],      ← новый ресурс
  "banners": []       ← новый ресурс
}
```

Сервер автоматически создаст CRUD эндпоинты для каждой коллекции.

---

## Структура проекта

```
fake-backend/
├── server.js          ← главный файл
├── config.js          ← SECRET_KEY, TOKEN_EXPIRES
├── db.json            ← база данных (JSON)
├── package.json
├── middleware/
│   └── auth.js        ← authGuard, roleGuard
├── routes/
│   ├── auth.js        ← /auth/login, /auth/register, /auth/me
│   └── upload.js      ← /upload/image, /upload/images
└── uploads/           ← загруженные картинки (создаётся автоматически)
    ├── products/
    ├── users/
    └── general/
```
