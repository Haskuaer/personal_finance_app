import { Router } from 'express'
import { getTransactions } from '../controllers/transactions.controller.js'

const router = Router()

router.get('/', getTransactions)

export default router