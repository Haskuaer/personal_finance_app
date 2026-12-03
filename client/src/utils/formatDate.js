export const formatDate = (
    date,
    style = 'short',
    locale = 'en-GB'
) => {
    return new Intl.DateTimeFormat(locale, {
        dateStyle: style
    }).format(new Date(date))
}