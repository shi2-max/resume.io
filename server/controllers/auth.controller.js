import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

function sign(user) {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'resumeio-development-secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ error: 'Name, email, and an 8-character password are required' })
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }
    const user = await User.create({ name, email: email.toLowerCase(), password: await bcrypt.hash(password, 12) })
    res.status(201).json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email } })
  } catch (error) { next(error) }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email: email?.toLowerCase() }).select('+password')
    if (!user || !(await bcrypt.compare(password || '', user.password))) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    res.json({ token: sign(user), user: { id: user._id, name: user.name, email: user.email } })
  } catch (error) { next(error) }
}

export async function profile(req, res, next) {
  try {
    const user = await User.findById(req.user.id)
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ id: user._id, name: user.name, email: user.email, profileImage: user.profileImage })
  } catch (error) { next(error) }
}
