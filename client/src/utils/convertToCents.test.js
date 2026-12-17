import { describe, it, expect } from 'vitest'
import { convertToCents } from './convertToCents.js'

describe('convertToCents', () => {

    // Verify accurate conversion of valid monetary amounts
    // without floating-point arithmetic.

    it.each([
        ["13.84", 1384],
        ["13.8", 1380],
        ["13", 1300],
        ["0.01", 1],
        ["0", 0],
        ["-25.50", -2550],
        ["19.99", 1999]
    ])('converts amount %s to %i cents', (input, expected) => {

        // Act
        const result = convertToCents(input)

        // Assert
        expect(result).toBe(expected)
    })

    // Ensure that unsupported formats and data types
    // are rejected before conversion.

    it.each([
        "",
        "abc",
        "1.005",
        "13.84.50",
        "13.",
        null,
        undefined,
        13.84
    ])('rejects invalid amount %j', (input) => {

        expect(() => convertToCents(input))
            .toThrow('Invalid amount format')
    })

    // Verify that values within the signed 32-bit integer
    // boundaries are accepted.

    it.each([
        ["21474836.46", 2147483646],
        ["21474836.47", 2147483647],
        ["-21474836.47", -2147483647],
        ["-21474836.48", -2147483648]
    ])('accepts boundary amount %s', (input, expected) => {
        
        const result = convertToCents(input)

        expect(result).toBe(expected)
    })

    // Prevent amounts exceeding the database integer range
    // from being accepted.

    it.each([
        "21474836.48",
        "-21474836.49"
    ])('rejects out-of-range amount %s', (input) => {

        expect(() => convertToCents(input))
            .toThrow('Amount out of range')
    })
})