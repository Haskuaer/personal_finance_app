import prisma from '#config/prisma.js'
import { getOwner } from './owner.service.js'
import { calculateShareBps } from '#utils/calculateShareBps.js'

export async function createTransaction(data) {

const { 
        date,
        subjectId,
        amountCents,
        categoryId,
        subcategoryId,
        description,
        share,
        shareBps,
        paidById,
        paidForId,
        debt,
        save 
    } = data

    const owner = await getOwner()

    const isPaidByOwner = paidById == null
        ? null
        : paidById === owner.id

    const calculatedShareBps = calculateShareBps({
        debt,
        share,
        shareBps,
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
            shareBps: calculatedShareBps,
            paidById,
            paidForId,
            debt,
            save
        }
    })

    return transaction
}