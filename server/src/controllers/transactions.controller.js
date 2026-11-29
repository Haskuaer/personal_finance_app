import prisma from '../config/prisma.js'

export const getTransactions = async (req, res, next) => {
    try {
        const transactions = await prisma.transaction.findMany()

        return res.status(200).json(transactions)
    } catch (error) {
        next(error)
    }
}