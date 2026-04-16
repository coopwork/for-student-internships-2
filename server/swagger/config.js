const swaggerJsdoc = require('swagger-jsdoc')

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '🚀 Fake Backend API',
      version: '1.0.0',
      description: `
Фейковый бэкенд для разработки фронтенда.

## Авторизация
Большинство эндпоинтов требуют JWT токен.  
Получи токен через **POST /auth/login**, затем нажми кнопку **Authorize** вверху страницы и введи:
\`\`\`
Bearer eyJ...
\`\`\`

## Роли
| Роль | Доступ |
|------|--------|
| **user** | GET запросы |
| **admin** | Все методы + загрузка файлов |

## Тестовые аккаунты
| Email | Пароль | Роль |
|-------|--------|------|
| admin@test.com | 123456 | admin |
| user@test.com | 123456 | user |
      `,
      contact: {
        name: 'Fake Backend',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Local development server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Введи JWT токен полученный из /auth/login',
        },
      },
      schemas: {
        // ── User ────────────────────────────────────────
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            email: { type: 'string', format: 'email', example: 'admin@test.com' },
            name: { type: 'string', example: 'Admin' },
            role: { type: 'string', enum: ['admin', 'user'], example: 'admin' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        // ── Auth ────────────────────────────────────────
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'admin@test.com' },
            password: { type: 'string', example: 'password' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['email', 'password', 'name'],
          properties: {
            email: { type: 'string', format: 'email', example: 'new@test.com' },
            password: { type: 'string', example: '123456' },
            name: { type: 'string', example: 'Новый пользователь' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
            user: { $ref: '#/components/schemas/User' },
          },
        },
        UpdateProfileRequest: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Новое имя' },
            password: { type: 'string', example: 'новый_пароль' },
          },
        },
        // ── Product ─────────────────────────────────────
        Product: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'iPhone 15 Pro' },
            description: { type: 'string', example: 'Смартфон Apple' },
            price: { type: 'number', example: 999 },
            category: { type: 'string', example: 'phones' },
            image: { type: 'string', nullable: true, example: '/uploads/products/photo.jpg' },
            stock: { type: 'integer', example: 50 },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        ProductRequest: {
          type: 'object',
          required: ['name', 'price'],
          properties: {
            name: { type: 'string', example: 'Samsung Galaxy S24' },
            description: { type: 'string', example: 'Флагманский смартфон Samsung' },
            price: { type: 'number', example: 799 },
            category: { type: 'string', example: 'phones' },
            image: { type: 'string', nullable: true, example: '/uploads/products/photo.jpg' },
            stock: { type: 'integer', example: 30 },
          },
        },
        // ── Upload ──────────────────────────────────────
        UploadResponse: {
          type: 'object',
          properties: {
            url: { type: 'string', example: '/uploads/products/1700000000-123456789.jpg' },
            filename: { type: 'string', example: '1700000000-123456789.jpg' },
            originalName: { type: 'string', example: 'photo.jpg' },
            size: { type: 'integer', example: 204800 },
            mimetype: { type: 'string', example: 'image/jpeg' },
          },
        },
        MultiUploadResponse: {
          type: 'object',
          properties: {
            files: {
              type: 'array',
              items: { $ref: '#/components/schemas/UploadResponse' },
            },
          },
        },
        // ── Generic ─────────────────────────────────────
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Сообщение об ошибке' },
          },
        },
        PaginatedProducts: {
          type: 'object',
          properties: {
            data: {
              type: 'array',
              items: { $ref: '#/components/schemas/Product' },
            },
            total: { type: 'integer', example: 100 },
          },
        },
      },
      // Переиспользуемые параметры
      parameters: {
        PageParam: {
          name: '_page',
          in: 'query',
          schema: { type: 'integer', default: 1 },
          description: 'Номер страницы',
        },
        LimitParam: {
          name: '_limit',
          in: 'query',
          schema: { type: 'integer', default: 10 },
          description: 'Количество записей на странице',
        },
        SortParam: {
          name: '_sort',
          in: 'query',
          schema: { type: 'string', example: 'price' },
          description: 'Поле для сортировки',
        },
        OrderParam: {
          name: '_order',
          in: 'query',
          schema: { type: 'string', enum: ['asc', 'desc'], default: 'asc' },
          description: 'Направление сортировки',
        },
        SearchParam: {
          name: 'search',
          in: 'query',
          schema: { type: 'string' },
          description: 'Полнотекстовый поиск по всем полям',
        },
      },
      responses: {
        Unauthorized: {
          description: 'Токен отсутствует или недействителен',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
              example: { error: 'Токен отсутствует' },
            },
          },
        },
        Forbidden: {
          description: 'Недостаточно прав (требуется роль admin)',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
              example: { error: 'Доступ запрещён. Требуется роль: admin. Ваша роль: user' },
            },
          },
        },
        NotFound: {
          description: 'Ресурс не найден',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
            },
          },
        },
      },
    },
    // Глобальная security — можно переопределить на уровне эндпоинта
    security: [{ BearerAuth: [] }],
    tags: [
      { name: 'Auth', description: 'Регистрация, вход, профиль' },
      { name: 'Upload', description: 'Загрузка изображений (admin only)' },
      { name: 'Products', description: 'CRUD продуктов' },
      { name: 'Categories', description: 'CRUD категорий' },
      { name: 'Orders', description: 'CRUD заказов' },
      { name: 'Users', description: 'CRUD пользователей (admin only)' },
    ],
  },
  apis: ['./swagger/paths/*.js'], // файлы с описанием эндпоинтов
}

module.exports = swaggerJsdoc(options)
