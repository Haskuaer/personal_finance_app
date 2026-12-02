import { Router } from 'express'
import controller from '../controllers/transactions.controller.js'

const {
    getTransactions,
    getTransaction,
    createTransaction,
    updateTransaction,
    deleteTransaction
} = controller

const router = Router()

router.get('/', getTransactions)
router.get('/:id', getTransaction)
router.post('/', createTransaction)
router.patch('/:id', updateTransaction)
router.delete('/:id', deleteTransaction)

export default router