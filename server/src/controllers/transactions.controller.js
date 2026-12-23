import prisma from '#config/prisma.js'
import HttpStatus from '#utils/HttpStatus.js'
import HttpError from '#utils/HttpError.js'
import ErrorCode from '#utils/ErrorCode.js'
import * as transactionService from '#services/transaction.service.js'

const getTransactions = async (req, res, next) => {

    const transactions = await prisma.transaction.findMany({
        include: {
            subject: true,
            category: true,
            subcategory: true,
            paidBy: true,
            paidFor: true
        }
    })

    if (!transactions) {
        throw new HttpError(
            HttpStatus.NOT_FOUND,
            ErrorCode.TRANSACTION_NOT_FOUND,
            'Transaction not found'
        )
    }

    return res.status(HttpStatus.OK).json(transactions)
}

const getTransaction = async (req, res, next) => {
    
    const { id } = req.params

    const transaction = await prisma.transaction.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            subject: true,
            category: true,
            subcategory: true,
            paidBy: true,
            paidFor: true
        }
    })

    if (!transaction) {
        throw new HttpError(
            HttpStatus.NOT_FOUND,
            ErrorCode.TRANSACTION_NOT_FOUND,
            'Transaction not found'
        )
    }

    return res.status(HttpStatus.OK).json(transaction)
}

const createTransaction = async (req, res, next) => {

    const data = req.body

    const transaction = await transactionService.createTransaction(data)

    return res.status(HttpStatus.CREATED).json(transaction)
}

export const updateTransaction = async (req, res, next) => {

    const id = Number(req.params.id)
    const data = req.body

    if (!Number.isSafeInteger(id) || id < 1)
        throw new HttpError(HttpStatus.BAD_REQUEST, ErrorCode.INVALID_ID, 'Invalid id')

    if (typeof data !== 'object' || data == null || Array.isArray(data))
        throw new HttpError(HttpStatus.BAD_REQUEST, ErrorCode.VALIDATION_ERROR, 'Invalid data')

    const updatedTransaction = await transactionService.updateTransaction(id, data)

    return res.status(HttpStatus.OK).json(updatedTransaction)
}

export const deleteTransaction = async (req, res, next) => {

    const { id } = req.params

    await prisma.transaction.delete({
        where: {
            id: Number(id)
        }
    })

    return res.status(204).send()
}

export default {
    getTransactions,
    getTransaction,
    createTransaction,
    updateTransaction,
    deleteTransaction
}