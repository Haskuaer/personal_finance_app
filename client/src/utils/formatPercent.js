export const formatPercent = (
    value,
    locale = 'pl-PL'
) => {
    if (value == null) return '-'

    return new Intl.NumberFormat(locale, {
        style: 'percent',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(value / 10000)
}