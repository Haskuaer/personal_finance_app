export const transactions = [
    {
       date: new Date(),
        subject: 'Biedronka',
        amount: 10,
        category: 'Groceries',
        subcategory: 'Mix',
        share: false,
        paidBy: null,
        paidFor: null,
        sharePercent: 0,
        debt: false,
        save: false
    },
    {
        date: new Date(),
        subject: 'Lidl',
        amount: 40,
        category: 'Groceries',
        subcategory: 'Mix',
        share: true,
        paidBy: 'Me',
        paidFor: 'Anna',
        sharePercent: 0.5,
        debt: true,
        save: false
    },
    {
        date: new Date(),
        subject: 'Anna',
        amount: 20,
        category: 'Transfer',
        subcategory: 'Repayment',
        share: false,
        paidBy: null,
        paidFor: null,
        sharePercent: 0,
        debt: false,
        save: true
    }
]