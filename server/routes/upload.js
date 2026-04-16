const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const { authGuard, roleGuard } = require('../middleware/auth')

const uploadDir = path.join(__dirname, '../uploads')

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = req.query.folder || 'general'
    const dir = path.join(uploadDir, folder)

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    cb(null, dir)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`
    cb(null, name)
  }
})

const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
  if (allowed.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error(`Недопустимый тип файла: ${file.mimetype}. Разрешено: jpeg, png, webp, gif, svg`))
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5 MB
})

const router = express.Router()

// ── POST /upload/image ────────────────────────────────────
// Requires: Bearer token (admin only)
// Query:    ?folder=products  (опционально, default: general)
// Body:     multipart/form-data  field: image
// Returns:  { url, filename, size, mimetype }
router.post('/image', authGuard, roleGuard('admin'), (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'Файл слишком большой. Максимум 5MB' })
      }
      return res.status(400).json({ error: err.message })
    }
    if (err) {
      return res.status(400).json({ error: err.message })
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Файл не передан. Используй поле "image"' })
    }

    const folder = req.query.folder || 'general'
    const url = `/uploads/${folder}/${req.file.filename}`

    res.status(201).json({
      url,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype
    })
  })
})

// ── POST /upload/images  — загрузка нескольких картинок ───
// Максимум 10 файлов за раз
router.post('/images', authGuard, roleGuard('admin'), (req, res) => {
  upload.array('images', 10)(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message })
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'Файлы не переданы. Используй поле "images"' })
    }

    const folder = req.query.folder || 'general'
    const files = req.files.map((file) => ({
      url: `/uploads/${folder}/${file.filename}`,
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype
    }))

    res.status(201).json({ files })
  })
})

module.exports = router
