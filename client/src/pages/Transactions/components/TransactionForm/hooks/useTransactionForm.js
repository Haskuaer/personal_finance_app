import { useState } from 'react'
import { useFetch } from '@hooks/useFetch.js'

import {
    getCategories,
    getSubjects,
    createTransaction
} from '@api/transactions.api.js'

import { buildTransactionPayload } from '../utils/buildTransactionPayload.js'

export function useTransactionForm({ onSuccess }) {

    const [isShared, setIsShared] = useState(false)
    const [isDebt, setIsDebt] = useState(false)
    const [save, setSave] = useState(false)

    const [categoryId, setCategoryId] = useState(null)
    const [subjectId, setSubjectId] = useState(null)

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState(null)

    const {
        data: categories,
        loading: categoriesLoading,
        error: categoriesError
    } = useFetch(getCategories)

    const {
        data: subjects,
        loading: subjectsLoading,
        error: subjectsError
    } = useFetch(getSubjects)

    const persons = subjects?.filter(
        subject => subject.type === 'Person'
    ) ?? []

    const defaultCategory = categories?.find(
        category => category.name === 'Groceries'
    ) ?? categories?.[0]

    const activeCategoryId = categoryId ?? defaultCategory?.id ?? ''

    const selectedCategory = categories?.find(
        category => category.id === Number(activeCategoryId)
    )

    const subcategories = selectedCategory?.subcategories ?? []

    const defaultSubject = subjects?.find(
        subject => subject.name === 'Anna'
    ) ?? subjects?.[0]

    const activeSubjectId = subjectId ?? defaultSubject?.id ?? ''

    const handleShareChange = (checked) => {
        setIsShared(checked)
        setIsDebt(checked)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (isSubmitting) return

        const values = Object.fromEntries(
            new FormData(e.currentTarget)
        )

        try {
            setIsSubmitting(true)
            setSubmitError(null)

            const payload = buildTransactionPayload(values, {
                isShared,
                isDebt,
                save
            })

            await createTransaction(payload)

            onSuccess?.()

        } catch (error) {
            setSubmitError(error.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    return {
        categories,
        subjects,
        persons,
        subcategories,

        loading: categoriesLoading || subjectsLoading,
        error: categoriesError || subjectsError,

        activeCategoryId,
        selectedCategory,
        setCategoryId,

        activeSubjectId,
        setSubjectId,

        isShared,
        isDebt,
        save,

        handleShareChange,
        setIsDebt,
        setSave,

        handleSubmit,
        isSubmitting,
        submitError
    }
}