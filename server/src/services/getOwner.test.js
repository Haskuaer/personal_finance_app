import { describe, it, expect, vi, beforeEach } from 'vitest'
import prisma from '../config/prisma.js'
import { getOwner } from './owner.service.js'

// Mock Prisma client to isolate tests from the databse
vi.mock('../config/prisma.js', () => ({
    default: {
        subject: {
            findMany: vi.fn()
        }
    }
}))

// Shared test fixture
const validOwner = {
    id: 13,
    type: 'Person',
    isOwner: true
}

describe('getOwner', () => {

    // Reset mock implementations and call history before each test
    beforeEach(() => {
        vi.resetAllMocks()
    })

    it('should return the owner when exactly one valid owner exists', async () => {

        // Arrange
        const owner = {...validOwner}

        prisma.subject.findMany.mockResolvedValue([owner])

        // Act
        const result = await getOwner()

        // Assert
        expect(result).toEqual(owner)
    })

    it('should throw error for mismatch owner type', async () => {

        //Arrange
        const owner = {
            ...validOwner,
            type: 'Brand'
        }

        prisma.subject.findMany.mockResolvedValue([owner])

        //Act & Assert
        await expect(getOwner())
            .rejects.toThrow('Owner must be a person')
    })

    it.each([
        { owners: []},
        { owners: [
            { ...validOwner },
            { ...validOwner, id: 14 }
        ]}
    ])('should throw error when none or multiple owners exist', async ({ owners }) => {

        prisma.subject.findMany.mockResolvedValue(owners)

        await expect(getOwner())
            .rejects.toThrow('Exactly one owner must exist')
    })

    it('should propagate database connection errors', async () => {

        // Arrange
        prisma.subject.findMany.mockRejectedValue(
            new Error('Database connection failed')
        )

        // Act & Assert
        await expect(getOwner())
            .rejects.toThrow('Database connection failed')
    })
})