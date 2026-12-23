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
        ownerSharePercent: "50"
    }

    const validFlags = {
        share: true,
        debt: true,
        save: false
    }

    // Verify the complete payload structure and data types
    // expected by the API.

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
            ownerShareBps: 5000,
            share: true,
            debt: true,
            save: false
        })
    })

    // Ensure that empty optional form fields are represented
    // as null in the API payload.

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
            share: false,
            debt: false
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

    // Verify that monetary amounts are correctly converted
    // when building the transaction payload.

    it.each([
        ["13.84", 1384],
        ["100", 10000],
        ["0.01", 1],
        ["0", 0],
        ["-25.50", -2550],
        ["19.99", 1999]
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

    // Ensure that amount validation errors propagate
    // through the payload builder.

    it('rejects amounts with more than two decimal places', () => {

        // Arrange
        const values = {
            ...validValues,
            amount: "1.005"
        }
        const flags = {
            ...validFlags
        }

        // Act & Assert
        expect(() => buildTransactionPayload(values, flags))
            .toThrow('Invalid amount format')
    })

    // Verify that percentage values are correctly
    // represented as integer basis points.

    it.each([
        ["50", 5000],
        ["100", 10000],
        ["0", 0],
        ["25.5", 2550],
        ["33.33", 3333],
        ["0.01", 1]
    ])('converts share percentage %s to %i basis points', (input, expected) => {

        // Arrange
        const values = {
            ...validValues,
            ownerSharePercent: input
        }
        const flags = {
            ...validFlags
        }

        // Act
        const result = buildTransactionPayload(values, flags)

        // Assert
        expect(result.ownerShareBps).toBe(expected)
    })

    // Prevent previously entered share percentages
    // from being included when sharing is disabled.

    it('returns null ownerShareBps when sharing is disabled', () => {

        // Arrange
        const values = {
            ...validValues
        }
        const flags = {
            ...validFlags,
            share: false
        }

        // Act
        const result = buildTransactionPayload(values, flags)

        // Assert
        expect(result.ownerShareBps).toBe(null)
    })

    // Verify how an empty share percentage is represented
    // in the transaction payload.

    it('returns null ownerShareBps when share percentage is empty', () => {

        // Arrange
        const values = {
            ...validValues,
            ownerSharePercent: ""
        }
        const flags = {
            ...validFlags
        }

        // Act
        const result = buildTransactionPayload(values, flags)

        // Assert
        expect(result.ownerShareBps).toBeNull()
    })
})