export function convertToCents(amount) {

    const pattern = /^-?\d+(\.\d{1,2})?$/

    if (typeof amount !== 'string' || !pattern.test(amount)) {
        throw new Error('Invalid amount format')
    }
    
    const [integer, fractional = "00"] = amount.split(".")
    const result = Number(integer + fractional.padEnd(2, "0"))

    if (result > 2147483647 || result < -2147483648) {
        throw new Error('Amount out of range')
    }

    return result
}