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
    date: new Date(validTransaction.date),
    settled: null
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

    it.each([
        [
            "Regular",
            {
                ...validTransaction, 
                ownerShareBps: 5000
            }, 
            {
                ...validTransaction, 
                ownerShareBps: 10000, 
                settled: null
            }
        ],
        [
            "Shared",
            {
                ...validTransaction, 
                ownerShareBps: 3000,
                share: true,
                debt: true,
                paidById: 13,
                paidForId: 14
            }, 
            {
                ...validTransaction, 
                ownerShareBps: 3000,
                share: true,
                debt: true,
                paidById: 13,
                paidForId: 14,
                settled: false
            }, 
        ],
        [
            "Debt paid by owner",
            {
                ...validTransaction, 
                ownerShareBps: null, 
                debt: true,
                paidById: 13,
                paidForId: 14
            }, 
            {
                ...validTransaction, 
                ownerShareBps: 0, 
                debt: true,
                paidById: 13,
                paidForId: 14,
                settled: false
            }
        ],
        [
            "Debt paid by another person",
            {
                ...validTransaction, 
                ownerShareBps: null, 
                debt: true,
                paidById: 14,
                paidForId: 13
            }, 
            {
                ...validTransaction, 
                ownerShareBps: 10000,
                debt: true,
                paidById: 14,
                paidForId: 13,
                settled: false
            }
        ]
    ])('should normalize %s transaction data before saving', async (name, input, expected) => {

        // Arrange
        const owner = {...validOwner}

        getOwner.mockResolvedValue(owner)
        prisma.transaction.create.mockResolvedValue(createdTransaction)

        // Act
        await createTransaction(input)

        // Assert
        expect(prisma.transaction.create).toHaveBeenCalledWith({
            data: {
                ...expected,
                date: new Date(expected.date)
            }
        })
    })

    it('should propagate owner retrieval errors without saving transaction', async () => {

        // Arrange
        getOwner.mockRejectedValue(new Error('Owner not found'))
        
        // Act & Assert
        await expect(createTransaction(validTransaction))
            .rejects.toThrow('Owner not found')

        expect(prisma.transaction.create)
            .not.toHaveBeenCalled()
    })

    it('should propagate owner share calculation errors without saving transaction', async () => {

        // Arrange
        const owner = {...validOwner}
        const data = {...validTransaction, share: true, debt: false}
        getOwner.mockResolvedValue(owner)

        // Act & Assert
        await expect(createTransaction(data))
            .rejects.toThrow('Shared transaction must be a debt')

        expect(prisma.transaction.create)
            .not.toHaveBeenCalled()
    })

    it('should propagate database errors when saving transaction', async () => {

        // Arrange
        const owner = {...validOwner}
        const data = {...validTransaction}

        getOwner.mockResolvedValue(owner)
        prisma.transaction.create.mockRejectedValue(new Error('Database connection failed'))

        // Act & Assert
        await expect(createTransaction(data))
            .rejects.toThrow('Database connection failed')

        expect(prisma.transaction.create)
            .toHaveBeenCalledTimes(1)
    })
})