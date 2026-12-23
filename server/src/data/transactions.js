export const transactions = [
    {
       date: new Date(),
        subject: 'Biedronka',
        amountCents: -1382,
        category: 'Groceries',
        subcategory: 'Mix',
        share: false,
        paidBy: null,
        paidFor: null,
        ownerShareBps: 10000,
        debt: false,
        settled: null,
        save: false
    },
    {
        date: new Date(),
        subject: 'Lidl',
        amountCents: -4299,
        category: 'Groceries',
        subcategory: 'Mix',
        share: true,
        paidBy: 'Me',
        paidFor: 'Anna',
        ownerShareBps: 5000,
        debt: true,
        settled: false,
        save: false
    },
    {
        date: new Date(),
        subject: 'Anna',
        amountCents: 2199,
        category: 'Transfer',
        subcategory: 'Repayment',
        share: false,
        paidBy: null,
        paidFor: null,
        ownerShareBps: 10000,
        debt: false,
        settled: null,
        save: true
    },
    {
        date: new Date(),
        subject: 'Lidl',
        amountCents: -3500,
        category: 'Groceries',
        subcategory: 'Mix',
        share: false,
        paidBy: 'Anna',
        paidFor: 'Me',
        ownerShareBps: 10000,
        debt: true,
        settled: true,
        save: false
    }
]