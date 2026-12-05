import { useState } from 'react'

import { createTransaction } from '@api/transactions.api.js'
import { useFetch } from '@hooks/useFetch'
import Button from '@components/Buttons/Button'
import styles from './TransactionForm.module.css'
import { getCategories } from '@api/transactions.api'
import { getSubjects } from '@api/transactions.api'

export default function TransactionForm({ onSuccess }) {

    const [isShared, setIsShared] = useState(false)
    const [isDebt, setIsDebt] = useState(false)
    const [save, setSave] = useState(false)
    const [categoryId, setCategoryId] = useState(null)
    const [subjectId, setSubjectId] = useState(null)

    const {data: categories, loading: categoriesLoading, error: categoriesError} = useFetch(getCategories)
    const {data: subjects, loading: subjectsLoading, error: subjectsError} = useFetch(getSubjects)

    const persons = subjects?.filter(
        subject => subject.type === 'Person'
    )

    const defaultCategory = categories?.find(
        category => category.name === 'Groceries'
    ) ?? categories?.[0]

    const activeCategoryId = categoryId ?? defaultCategory?.id ?? ''

    const selectedCategory = categories?.find(
        category => category.id === Number(activeCategoryId)
    )

    const subcategories = selectedCategory?.subcategories ?? []

    console.log(subcategories)

    const defaultSubject = subjects?.find(
        subject => subject.name === 'Anna'
    ) ?? subjects?.[0]

    const activeSubjectId = subjectId ?? defaultSubject?.id ?? ''

    if (categoriesLoading || subjectsLoading) return <p>Loading</p>

    if (categoriesError) return <p>{categoriesError.message}</p>

    if (subjectsError) return <p>{subjectsError.message}</p>

    if (!categories || categories.length === 0) {
        return <p>No categories found</p>
    }

    if (!subjects || subjects.length === 0) {
        return <p>No subjects found</p>
    }

    console.log(selectedCategory?.color)

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const values = Object.fromEntries(formData)

        const data = {

            date: values.date,
            description: values.description || null,

            amountCents: Math.round(Number(values.amount) * 100),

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

            isShared,
            isDebt,
            save,

            shareBps: isShared && values.sharePercent
                ? Math.round(Number(values.sharePercent) * 100)
                : null
        }

        try {
            const result = await createTransaction(data)
            console.log(result)
            onSuccess?.()
        } catch (error) {
            console.error(error.message)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <section className={styles.addTransaction}>

                <fieldset className={styles.item}>
                    <label>Date</label>
                    <input 
                        id="date"
                        name="date"
                        type="date"
                        defaultValue={new Date().toLocaleDateString('sv-SE')} 
                    />
                </fieldset>
                
                <fieldset className={styles.item}>
                    <label>Subject</label>
                    <select
                        id="subject"
                        name="subjectId"
                        value={activeSubjectId}
                        onChange={e => setSubjectId(e.target.value)}
                        required
                    >

                        {subjects.map(subject => (
                            <option
                                key={subject.id}
                                value={subject.id}
                            >

                                {subject.name}
                            </option>
                        ))}
                    </select>
                </fieldset>

                <fieldset className={styles.item}>
                    <label>Amount</label>
                    <input
                        id="amount" 
                        name="amount"
                        type="number"
                        step="0.01"
                        required
                    />
                </fieldset>

                <fieldset  className={styles.item}>
                    <label>Category</label>
                    <select 
                        id="category" 
                        name="categoryId"
                        value={activeCategoryId}
                        className={styles.category}
                        style={{ '--category-color': selectedCategory?.color }}
                        onChange={e => setCategoryId(e.target.value)}
                        required 
                    >

                        {categories.map(category => (
                            <option
                                key={category.id}
                                value={category.id}
                                className={styles.category}
                                style={{ '--category-color': category.color }}
                            >

                                {category.name}
                            </option>
                        ))}
                    </select>
                </fieldset>

                <fieldset className={styles.item}>
                    <label>Subcategory</label>
                    <select
                        key={activeCategoryId}
                        id="subcategory"
                        name="subcategoryId"
                        defaultValue={subcategories[0]?.id ?? ''}
                        disabled={!activeCategoryId || subcategories.length === 0}
                    >
                        {subcategories.map(subcategory => (
                            <option
                                key={subcategory.id}
                                value={subcategory.id}
                            >

                                {subcategory.name}
                            </option>
                        ))}
                    </select>
                </fieldset>

                <fieldset className={styles.item}>
                    {/* EMPTY */}
                </fieldset>

                <fieldset className={styles.item} disabled={!isShared && !isDebt}>
                    <label>Paid By</label>
                    <select
                        id="paidBy"
                        name="paidById"
                        defaultValue=""
                    >

                        {persons.map(person => (
                            <option key={person.id} value={person.id}>
                                {person.name}
                            </option>
                        ))}
                    </select>
                </fieldset>

                <fieldset 
                    className={styles.item} 
                    disabled={!isShared && !isDebt}
                >

                    <label>Paid For</label>
                    <select
                        id="paidFor"
                        name="paidForId"
                        defaultValue=""
                    >

                        {persons.map(person => (
                            <option key={person.id} value={person.id}>
                                {person.name}
                            </option>
                        ))}
                    </select>
                </fieldset>

                <fieldset 
                    className={styles.item} 
                    disabled={!isShared}
                >

                    <label>Share %</label>
                    <input
                        id="sharePercent"
                        name="sharePercent"
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        required={isShared}
                    />
                </fieldset>

                <fieldset className={styles.item}>
                    {/* EMPTY */}
                </fieldset>

                <fieldset className={`${styles.item} ${styles.description}`}>
                    <label>Description</label>
                    <textarea
                        id="description"
                        name="description"
                    />
                </fieldset>

                <fieldset className={styles.checkbox}>
                    <label>
                        <input 
                            type="checkbox"
                            checked={isShared}
                            onChange={e => {
                                setIsShared(e.target.checked)
                                setIsDebt(e.target.checked)
                            }}
                        />
                        Shared
                    </label>

                    <label>
                        <input 
                            type="checkbox"
                            checked={isDebt}
                            onChange={e => setIsDebt(e.target.checked)}
                        />
                        Debt
                    </label>

                    <label>
                        <input 
                            type="checkbox"
                            checked={save}
                            onChange={e => setSave(e.target.checked)}
                        />
                        Save
                    </label>
                </fieldset>

            </section>

            <section className={styles.buttonSection}>                
                <Button 
                    text="Add"
                    variant="primary"
                    size="medium"
                    type="submit"
                />
            </section>
        </form>
    )
}