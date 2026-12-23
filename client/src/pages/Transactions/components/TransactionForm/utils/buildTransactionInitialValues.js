export default function buildTransactionInitialValues(values) {

    return {
        date: values.date.split('T')[0],
        amount: values.amountCents / 100,
        ownerSharePercent: values.ownerShareBps != null ? values.ownerShareBps / 100 : null, 

        description: values.description,
        subjectId: values.subjectId,
        categoryId: values.categoryId,
        subcategoryId: values.subcategoryId,
        paidById: values.paidById,
        paidForId: values.paidForId,
        share: values.share,
        debt: values.debt,
        save: values.save
    }
}