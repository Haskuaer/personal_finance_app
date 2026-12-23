import prisma from '#config/prisma.js'
import HttpStatus from '#utils/HttpStatus.js'
import HttpError from '#utils/HttpError.js'
import ErrorCode from '#utils/ErrorCode.js'
import { getOwner } from './owner.service.js'
import { calculateOwnerShareBps } from '#utils/calculateOwnerShareBps.js'

const UPDATABLE_TRANSACTION_FIELDS = [
    'amountCents',
    'date',
    'share',
    'ownerShareBps',
    'description',
    'debt',
    'save',
    'subjectId',
    'categoryId',
    'subcategoryId',
    'paidById',
    'paidForId'
]

export async function createTransaction(data) {

const { 
        date,
        subjectId,
        amountCents,
        categoryId,
        subcategoryId,
        description,
        share,
        ownerShareBps,
        paidById,
        paidForId,
        debt,
        save 
    } = data

    const owner = await getOwner()

    const isPaidByOwner = paidById == null
        ? null
        : paidById === owner.id

    const calculatedOwnerShareBps = calculateOwnerShareBps({
        debt,
        share,
        ownerShareBps,
        isPaidByOwner
    })

    const transaction = await prisma.transaction.create({
        data: {
            date: new Date(date),
            subjectId,
            amountCents,
            categoryId,
            subcategoryId,
            description,
            share,
            ownerShareBps: calculatedOwnerShareBps,
            paidById,
            paidForId,
            debt,
            settled: debt ? false : null,
            save
        }
    })

    return transaction
}

export async function updateTransaction(id, data) {

    const transaction = await prisma.transaction.findUnique({
        where: { id }
    })

    if (!transaction)
        throw new HttpError(HttpStatus.NOT_FOUND, ErrorCode.TRANSACTION_NOT_FOUND, 'Transaction not found')

    const filteredData = Object.fromEntries(
        Object.entries(data).filter(([key, value]) => {
            return UPDATABLE_TRANSACTION_FIELDS.includes(key) && value !== undefined
        })
    )

    if (filteredData.date !== undefined) {
        filteredData.date = new Date(filteredData.date)
    }

    const mergedData = {
        ...transaction,
        ...filteredData
    }

    const owner = await getOwner()

    const isPaidByOwner = mergedData.paidById == null
        ? null
        : mergedData.paidById === owner.id

    const calculatedOwnerShareBps = calculateOwnerShareBps({
        debt: mergedData.debt,
        share: mergedData.share,
        ownerShareBps: mergedData.ownerShareBps,
        isPaidByOwner
    })

    const isDebtChanged = transaction.debt !== mergedData.debt
    const settledStatus = isDebtChanged 
        ? mergedData.debt ? false : null
        : transaction.settled

    const updatedTransaction = await prisma.transaction.update({
        where: { id }, 
        data: {
            ...filteredData,
            ownerShareBps: calculatedOwnerShareBps,
            settled: settledStatus
        }
    })

    return updatedTransaction
}