import { Router } from 'express'
import auth from '../middleware/auth.js'
import { create, duplicate, get, list, remove, update } from '../controllers/resume.controller.js'

const router = Router()
router.use(auth)
router.post('/', create)
router.get('/', list)
router.get('/:id', get)
router.put('/:id', update)
router.delete('/:id', remove)
router.post('/:id/duplicate', duplicate)

export default router
