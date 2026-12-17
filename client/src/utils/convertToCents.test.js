import { describe, it, expect } from 'vitest'
import { convertToCents } from './convertToCents.js'

describe('convertToCents', () => {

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
})