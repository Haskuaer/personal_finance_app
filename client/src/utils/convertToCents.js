export function convertToCents(amount) {

    const pattern = /^-?\d+(\.\d{1,2})?$/

    if (typeof amount !== 'string' || !pattern.test(amount)) {
        throw new Error('Invalid amount format')
    }
    
    const [integer, fractional = "00"] = amount.split(".")
    const result = integer + fractional.padEnd(2, "0")

    return Number(result)
}