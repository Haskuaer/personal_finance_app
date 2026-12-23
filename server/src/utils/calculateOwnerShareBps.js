export function calculateOwnerShareBps({
    debt,
    share,
    ownerShareBps,
    isPaidByOwner
}) {
    
    // Guard clauses
    if (share && !debt) throw new Error('Shared transaction must be a debt')

    // Regular transaction
    if (!debt) return 10000

    // Shared transaction
    if (share) {
        if (!Number.isInteger(ownerShareBps)) 
            throw new Error('Share bps must be an integer')

        if (ownerShareBps < 0 || ownerShareBps > 10000) 
            throw new Error('Share bps must be in range from 0 to 10000')
        
        return ownerShareBps
    }

    // Debt transaction
    if (typeof isPaidByOwner !== 'boolean') 
        throw new Error('Debt-only transaction requires a boolean isPaidByMe value')

    return isPaidByOwner ? 0: 10000
}