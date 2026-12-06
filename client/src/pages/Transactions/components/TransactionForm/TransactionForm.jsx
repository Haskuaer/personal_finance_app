import BasicFields from './components/BasicFields.jsx'
import CategoryFields from './components/CategoryFields.jsx'
import SettlementFields from './components/SettlementFields.jsx'
import FlagFields from './components/FlagFields.jsx'
import Button from '@components/Buttons/Button'
import styles from './TransactionForm.module.css'

import {useTransactionForm} from './hooks/useTransactionForm.js'

export default function TransactionForm({ onSuccess }) {

    const form = useTransactionForm({ onSuccess })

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
                />

                <CategoryFields
                    categories={form.categories}
                    subcategories={form.subcategories}
                    activeCategoryId={form.activeCategoryId}
                    selectedCategory={form.selectedCategory}
                    onCategoryChange={form.setCategoryId}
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

            <section className={styles.buttonSection}>                
                <Button 
                    text={form.isSubmitting ? 'Adding...' : 'Add'}
                    variant="primary"
                    size="medium"
                    type="submit"
                    disabled={form.isSubmitting}
                />
            </section>
        </form>
    )
}