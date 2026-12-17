import { describe, it, expect } from 'vitest'
import { buildTransactionPayload } from './buildTransactionPayload.js'

describe('buildTransactionPayload', () => {

    const validValues = {
        date: "2026-12-15",
        description: "Something",
        amount: "13.84",
        subjectId: "16",
        categoryId: "15",
        subcategoryId: "155",
        paidById: "13",
        paidForId: "15",
        sharePercent: "50"
    }

    const validFlags = {
        isShared: true,
        isDebt: true,
        save: false
    }

    it('builds transaction payload from form values', () => {

        // Arrange
        const values = {
            ...validValues
        }
        const flags = {
            ...validFlags
        }

        // Act
        const result = buildTransactionPayload(values, flags)

        // Assert
        expect(result).toStrictEqual({
            date: "2026-12-15",
            description: "Something",
            amountCents: 1384,
            subjectId: 16,
            categoryId: 15,
            subcategoryId: 155,
            paidById: 13,
            paidForId: 15,
            shareBps: 5000,
            isShared: true,
            isDebt: true,
            save: false
        })
    })

    it('converts empty optional fields to null', () => {

        // Arrange
        const values = {
            ...validValues,
            description: "",
            paidById: "",
            paidForId: ""
        }
        const flags = {
            ...validFlags,
            isShared: false,
            isDebt: false
        }

        // Act
        const result = buildTransactionPayload(values, flags)

        // Assert
        expect(result).toMatchObject({
            description: null,
            paidById: null,
            paidForId: null
        })
    })

    it.each([
        ["13.84", 1384],
        ["100", 10000],
        ["0.01", 1],
        ["0", 0],
        ["-25.50", -2550],
        ["19.99", 1999],
        ["1.005", 101]
    ])('converts amount %s to %i cents', (input, expected) => {

        // Arrange
        const values = {
            ...validValues,
            amount: input
        }
        const flags = {
            ...validFlags
        }

        // Act
        const result = buildTransactionPayload(values, flags)

        // Assert
        expect(result.amountCents).toBe(expected)
    })

})