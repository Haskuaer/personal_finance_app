export const transactions = [
    {
       date: new Date(),
        subject: 'Biedronka',
        amountCents: 1382,
        category: 'Groceries',
        subcategory: 'Mix',
        share: false,
        paidBy: null,
        paidFor: null,
        shareBps: null,
        debt: false,
        save: false
    },
    {
        date: new Date(),
        subject: 'Lidl',
        amountCents: 4299,
        category: 'Groceries',
        subcategory: 'Mix',
        share: true,
        paidBy: 'Me',
        paidFor: 'Anna',
        shareBps: 5000,
        debt: true,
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
        shareBps: null,
        debt: false,
        save: true
    }
]