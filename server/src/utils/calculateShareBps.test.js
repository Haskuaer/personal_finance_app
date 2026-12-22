import { describe, it, expect } from 'vitest'
import { calculateShareBps } from './calculateShareBps.js'

describe('calculateShareBps', () => {

    const validData = [
        {
            name: 'Regular transaction',
            input: {
                share: false,
                debt: false,
                shareBps: null,
                isPaidByOwner: null
            },
            expected: 10000
        },
        {
            name: 'Shared cost 50%',
            input: {
                share: true,
                debt: true,
                shareBps: 5000,
                isPaidByOwner: true
            },
            expected: 5000
        },
        {
            name: 'Shared cost 30%',
            input: {
                share: true,
                debt: true,
                shareBps: 3000,
                isPaidByOwner: false
            },
            expected: 3000
        },
        {
            name: 'Shared cost 0%',
            input: {
                share: true,
                debt: true,
                shareBps: 0,
                isPaidByOwner: true
            },
            expected: 0
        },
        {
            name: 'Shared cost 100%',
            input: {
                share: true,
                debt: true,
                shareBps: 10000,
                isPaidByOwner: false
            },
            expected: 10000
        },
        {
            name: 'I paid for someone',
            input: {
                share: false,
                debt: true,
                shareBps: null,
                isPaidByOwner: true
            },
            expected: 0
        },
        {
            name: 'Someone paid for me',
            input: {
                share: false,
                debt: true,
                shareBps: null,
                isPaidByOwner: false
            },
            expected: 10000
        },
    ]

    const invalidData = [
        {
            name: 'Share without debt',
            input: {
                share: true,
                debt: false,
                shareBps: 5000,
                isPaidByOwner: true
            },
            expected: Error
        },
        {
            name: 'Missing share value',
            input: {
                share: true,
                debt: true,
                shareBps: null,
                isPaidByOwner: true
            },
            expected: Error
        },
        {
            name: 'Negative share',
            input: {
                share: true,
                debt: true,
                shareBps: -100,
                isPaidByOwner: true
            },
            expected: Error
        },
        {
            name: 'Share above 100%',
            input: {
                share: true,
                debt: true,
                shareBps: 10100,
                isPaidByOwner: true
            },
            expected: Error
        },
        {
            name: 'Non-integer share',
            input: {
                share: true,
                debt: true,
                shareBps: 2500.5,
                isPaidByOwner: true
            },
            expected: Error
        },
        {
            name: 'Unknown payer',
            input: {
                share: false,
                debt: true,
                shareBps: null,
                isPaidByOwner: null
            },
            expected: Error
        },
    ]

    it.each(validData)('$name', ({ input, expected }) => {

        const result = calculateShareBps(input)

        expect(result).toBe(expected)
    })

    it.each(invalidData)('$name', ({ input, expected }) => {

        expect(() => calculateShareBps(input)).toThrow(expected)
    })
})