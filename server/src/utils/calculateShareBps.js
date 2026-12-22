export function calculateShareBps({
    debt,
    share,
    shareBps,
    isPaidByOwner
}) {
    
    // Guard clauses
    if (share && !debt) throw new Error('Shared transaction must be a debt')

    // Regular transaction
    if (!debt) return 10000

    // Shared transaction
    if (share) {
        if (!Number.isInteger(shareBps)) 
            throw new Error('Share bps must be an integer')

        if (shareBps < 0 || shareBps > 10000) 
            throw new Error('Share bps must be in range from 0 to 10000')
        
        return shareBps
    }

    // Debt transaction
    if (typeof isPaidByOwner !== 'boolean') 
        throw new Error('Debt-only transaction requires a boolean isPaidByMe value')

    return isPaidByOwner ? 0: 10000
}