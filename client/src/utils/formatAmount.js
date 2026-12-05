export const formatAmount = (
    amount,
    currency = 'PLN',
    locale = 'pl-PL'
) => {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency
    }).format(amount / 100)
}