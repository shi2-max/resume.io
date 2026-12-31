import cors from 'cors'
import express from 'express'
import path from 'path'
import multer from 'multer'
import authRoutes from './routes/auth.routes.js'
import resumeRoutes from './routes/resume.routes.js'
import auth from './middleware/auth.js'

const app = express()
const upload = multer({
  dest: path.resolve(process.cwd(), 'server/uploads'),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, next) => next(null, ['image/jpeg', 'image/png'].includes(file.mimetype)),
})

const allowedOrigins = [
  process.env.CLIENT_ORIGIN,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
    return callback(new Error('Origin not allowed'))
  },
}))
app.use(express.json({ limit: '10mb' }))
app.use('/uploads', express.static(path.resolve(process.cwd(), 'server/uploads')))
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'resume.io-api' }))
app.use('/api/auth', authRoutes)
app.use('/api/resumes', resumeRoutes)
app.use('/api/uploads/profile', auth)
app.post('/api/uploads/profile', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Upload a JPG or PNG image under 5 MB' })
  res.status(201).json({ url: `/uploads/${req.file.filename}` })
})
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))
app.use((error, req, res, _next) => {
  if (error instanceof multer.MulterError) return res.status(400).json({ error: error.message })
  res.status(error.status || 500).json({ error: error.message || 'Internal server error' })
})

export default app
