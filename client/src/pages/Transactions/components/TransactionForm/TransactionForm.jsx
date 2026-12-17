import BasicFields from './components/BasicFields.jsx'
import CategoryFields from './components/CategoryFields.jsx'
import SettlementFields from './components/SettlementFields.jsx'
import FlagFields from './components/FlagFields.jsx'
import ButtonsSection from './components/ButtonsSection.jsx'
import styles from './TransactionForm.module.css'

import {useTransactionForm} from './hooks/useTransactionForm.js'

export default function TransactionForm({ onSuccess, action, initialValues, purpose, onClose }) {

    const form = useTransactionForm({ onSuccess, action, initialValues })


    if (form.loading) return <p>Loading...</p>

    if (form.error) return <p>{form.error.message}</p>

    if (!form.categories?.length) {
        return <p>No categories found</p>
    }

    if (!form.subjects?.length) {
        return <p>No subjects found</p>
    }

    return (
        <form onSubmit={form.handleSubmit}>

            <section className={styles.addTransaction}>

                <BasicFields
                    subjects={form.subjects}
                    activeSubjectId={form.activeSubjectId}
                    onSubjectChange={form.setSubjectId}
                    initialDate={initialValues?.date}
                    initialAmount={initialValues?.amount}
                />

                <CategoryFields
                    categories={form.categories}
                    subcategories={form.subcategories}
                    activeCategoryId={form.activeCategoryId}
                    selectedCategory={form.selectedCategory}
                    onCategoryChange={form.setCategoryId}
                    initialCategoryId={initialValues?.categoryId}
                    initialSubcategoryId={initialValues?.subcategoryId}
                />

                <fieldset 
                    className={styles.item}
                    aria-hidden="true"
                >
                    {/* SPACER */}
                </fieldset>

                <SettlementFields
                    persons={form.persons}
                    isShared={form.isShared}
                    isDebt={form.isDebt}
                    initialPaidById={initialValues?.paidById}
                    initialPaidForId={initialValues?.paidForId}
                    initialSharePercent={initialValues?.sharePercent}
                />

                <fieldset 
                    className={styles.item}
                    aria-hidden="true"
                >
                    {/* SPACER */}
                </fieldset>

                <fieldset className={`${styles.item} ${styles.description}`}>
                    <label>Description</label>

                    <textarea
                        id="description"
                        name="description"
                        defaultValue={initialValues?.description}
                    />
                </fieldset>

                <FlagFields 
                    isShared={form.isShared}
                    isDebt={form.isDebt}
                    save={form.save}
                    onShareChange={form.handleShareChange}
                    onDebtChange={form.setIsDebt}
                    onSaveChange={form.setSave}
                />

            </section>

            {form.submitError && (
                <p role="alert">{form.submitError}</p>
            )}

            <ButtonsSection purpose={purpose} isSubmitting={form.isSubmitting} onClose={onClose}/>

        </form>
    )
}