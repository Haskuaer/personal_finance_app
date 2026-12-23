import prisma from '#config/prisma.js'
import { getOwner } from './owner.service.js'
import { calculateOwnerShareBps } from '#utils/calculateOwnerShareBps.js'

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