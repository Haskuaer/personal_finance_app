import prisma from '../config/prisma.js'

export const getTransactions = async (req, res, next) => {
    try {
        const transactions = await prisma.transaction.findMany()

        return res.status(200).json(transactions)
    } catch (error) {
        next(error)
    }
}

export const getTransaction = async (req, res, next) => {
    
    const { id } = req.params

    try {
        const transaction = await prisma.transaction.findUnique({
            where: {
                id: Number(id)
            }
        })

        if (!transaction) {
            return res.status(404).json({
                message: 'Transaction not found'
            })
        }

        return res.status(200).json(transaction)
    } catch (error) {
        next(error)
    }
}

export const createTransaction = async (req, res, next) => {

    const { 
        date,
        subject,
        amount,
        category,
        subcategory,
        description,
        isShared,
        sharePercent,
        paidBy,
        paidFor,
        isDebt,
        save 
    } = req.body

    try {
        const transaction = await prisma.transaction.create({
            data: {
                date: new Date(date),
                subject,
                amount,
                category,
                subcategory,
                description,
                share: isShared,
                sharePercent,
                paidBy,
                paidFor,
                debt: isDebt,
                save
            }
        })

        return res.status(201).json(transaction)
    } catch (error) {
        next(error)
    }
}

export const updateTransaction = async (req, res, next) => {

    const { id } = req.params
    const {
        date,
        subject,
        amount,
        category,
        subcategory,
        description,
        isShared,
        paidBy,
        paidFor,
        sharePercent,
        isDebt,
        save
    } = req.body

    try {
        const transaction = await prisma.transaction.update({
            where: {
                id: Number(id)
            },
            data: {
                date: date !== undefined ? new Date(date) : undefined,
                subject,
                amount,
                category,
                subcategory,
                description,
                share: isShared,
                sharePercent,
                paidBy,
                paidFor,
                debt: isDebt,
                save
            }
        })

        return res.status(200).json(transaction)

    } catch (error) {
        next(error)
    }
}

export const deleteTransaction = async (req, res, next) => {

    const { id } = req.params

    try {
        await prisma.transaction.delete({
            where: {
                id: Number(id)
            }
        })

        return res.status(204).send()

    } catch (error) {
        next(error)
    }
}

export default {
    getTransactions,
    getTransaction,
    createTransaction,
    updateTransaction,
    deleteTransaction
}