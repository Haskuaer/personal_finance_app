import { Router } from 'express'
import controller from '#controllers/category.controller.js'

const {
    getCategories
} = controller

const router = Router()

router.get('/', getCategories)

export default router