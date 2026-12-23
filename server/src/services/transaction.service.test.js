import { describe, it, expect, vi, beforeEach } from 'vitest'
import prisma from '#config/prisma.js'
import { getOwner } from './owner.service.js'
import { createTransaction } from './transaction.service.js'

vi.mock('./owner.service.js', () => ({
    getOwner: vi.fn()
}))

vi.mock('#config/prisma.js', () => ({
    default: {
        transaction: {
            create: vi.fn()
        }
    }
}))

// Owner fixture
const validOwner = {
    id: 13,
    type: 'Person',
    isOwner: true
}

// Transaction fixture
const validTransaction = {
    amountCents: 2400,
    date: '2026-12-22',
    description: null,
    share: false,
    ownerShareBps: 10000,
    debt: false,
    save: false,
    subjectId: 46,
    categoryId: 15,
    subcategoryId: 173,
    paidById: null,
    paidForId: null
}

// Created transaction object fixture
const createdTransaction = {
    ...validTransaction,
    id: 150,
    date: new Date(validTransaction.date)
}

describe('createTransaction', () => {

    beforeEach(() => {
        vi.resetAllMocks()
    })

    it('should return created transaction', async () => {

        // Arrange
        const owner = {...validOwner}
        const data = {...validTransaction}

        getOwner.mockResolvedValue(owner)
        prisma.transaction.create.mockResolvedValue(createdTransaction)

        // Act
        const result = await createTransaction(data) 

        // Assert
        expect(result).toEqual(createdTransaction)
    })

    it('should normalize regular transaction data before saving', async () => {

        // Arrange
        const owner = {...validOwner}
        const data = {...validTransaction, ownerShareBps: 5000}

        getOwner.mockResolvedValue(owner)
        prisma.transaction.create.mockResolvedValue(createdTransaction)

        // Act
        await createTransaction(data)

        // Assert
        expect(prisma.transaction.create).toHaveBeenCalledWith({
            data: {
                ...data,
                date: new Date(data.date),
                ownerShareBps: 10000
            }
        })
    })
})