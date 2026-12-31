import jwt from 'jsonwebtoken'

export default function auth(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return res.status(401).json({ error: 'Authentication required' })
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'resumeio-development-secret')
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired session' })
  }
}
