import { convertToCents } from '@utils/convertToCents.js'

export function buildTransactionPayload(
    values,
    { share, debt, save }
) {
    return {
        date: values.date,
        description: values.description || null,

        amountCents: convertToCents(values.amount),

        subjectId: Number(values.subjectId),
        categoryId: Number(values.categoryId),

        subcategoryId: values.subcategoryId
            ? Number(values.subcategoryId)
            : null,

        paidById: values.paidById
            ? Number(values.paidById)
            : null,

        paidForId: values.paidForId
            ? Number(values.paidForId)
            : null,

        share,
        debt,
        save,

        shareBps: share && values.sharePercent
            ? Math.round(Number(values.sharePercent) * 100)
            : null
    }
}