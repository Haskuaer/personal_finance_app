import prisma from '#config/prisma.js'
import HttpStatus from '#utils/HttpStatus.js'
import HttpError from '#utils/HttpError.js'
import ErrorCode from '#utils/ErrorCode.js'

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

    const { 
        date,
        subjectId,
        amountCents,
        categoryId,
        subcategoryId,
        description,
        isShared,
        shareBps,
        paidById,
        paidForId,
        isDebt,
        save 
    } = req.body

    const transaction = await prisma.transaction.create({
        data: {
            date: new Date(date),
            subjectId,
            amountCents,
            categoryId,
            subcategoryId,
            description,
            share: isShared,
            shareBps,
            paidById,
            paidForId,
            debt: isDebt,
            save
        }
    })

    return res.status(HttpStatus.CREATED).json(transaction)
}

export const updateTransaction = async (req, res, next) => {

    console.log('Request body: ', req.body)

    const { id } = req.params
    const {
        amountCents,
        date,
        description,
        share,
        shareBps,
        debt,
        save,
        subjectId,
        categoryId,
        subcategoryId,
        paidById,
        paidForId
    } = req.body

    const transaction = await prisma.transaction.update({
        where: {
            id: Number(id)
        },
        data: {
            date: date !== undefined ? new Date(date) : undefined,
            amountCents,
            description,
            share,
            shareBps,
            debt,
            save,
            subjectId,
            categoryId,
            subcategoryId,
            paidById,
            paidForId
        }
    })
        
    return res.status(HttpStatus.OK).json(transaction)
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