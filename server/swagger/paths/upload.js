/**
 * @swagger
 * /upload/image:
 *   post:
 *     tags: [Upload]
 *     summary: Загрузить одно изображение
 *     description: |
 *       Загружает изображение на сервер и возвращает URL.
 *       Файл сразу доступен по адресу: `http://localhost:3001{url}`
 *
 *       **Разрешённые форматы:** jpeg, png, webp, gif, svg
 *       **Максимальный размер:** 5MB
 *
 *       **Только admin**
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: folder
 *         in: query
 *         schema:
 *           type: string
 *           example: products
 *         description: Подпапка для сохранения (products, users, general)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [image]
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Файл изображения
 *     responses:
 *       201:
 *         description: Изображение загружено
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UploadResponse'
 *             example:
 *               url: /uploads/products/1700000000-123456789.jpg
 *               filename: 1700000000-123456789.jpg
 *               originalName: photo.jpg
 *               size: 204800
 *               mimetype: image/jpeg
 *       400:
 *         description: Файл не передан или недопустимый формат/размер
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */

/**
 * @swagger
 * /upload/images:
 *   post:
 *     tags: [Upload]
 *     summary: Загрузить несколько изображений
 *     description: |
 *       Загружает до **10 изображений** за один запрос.
 *
 *       **Только admin**
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: folder
 *         in: query
 *         schema:
 *           type: string
 *           example: products
 *         description: Подпапка для сохранения
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [images]
 *             properties:
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Массив файлов (до 10 штук)
 *     responses:
 *       201:
 *         description: Изображения загружены
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MultiUploadResponse'
 *       400:
 *         description: Файлы не переданы или ошибка загрузки
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 */
