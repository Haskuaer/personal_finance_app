import { useState } from 'react'

import { createTransaction } from '@api/transactions.api.js'
import Button from '@components/Buttons/Button'
import styles from './TransactionForm.module.css'

export default function TransactionForm() {

    const [isShared, setIsShared] = useState(false)
    const [isDebt, setIsDebt] = useState(false)
    const [save, setSave] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const values = Object.fromEntries(formData)

        const data = {
            ...values,

            amount: Number(values.amount),

            isShared,
            isDebt,
            save,

            paidBy: values.paidBy ?? null,
            paidFor: values.paidFor ?? null,

            sharePercent: isShared && values.sharePercent
                ? Number(values.sharePercent)
                : null
        }

        try {
            const result = await createTransaction(data)
            console.log(result)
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
                    <input
                        id="subject" 
                        name="subject"
                        type="text" 
                    />
                </fieldset>

                <fieldset className={styles.item}>
                    <label>Amount</label>
                    <input
                        id="amount" 
                        name="amount"
                        type="number"
                    />
                </fieldset>

                <fieldset  className={styles.item}>
                    <label>Category</label>
                    <select 
                        id="category" 
                        name="category"
                    >

                        <option value="shopping">Shopping</option>
                        <option value="service">Service</option>
                    </select>
                </fieldset>

                <fieldset className={styles.item}>
                    <label>Subcategory</label>
                    <input
                        id="subcategory" 
                        name="subcategory"
                        type="text" 
                    />
                </fieldset>

                <fieldset className={styles.item}>
                    {/* EMPTY */}
                </fieldset>

                <fieldset className={styles.item} disabled={!isShared && !isDebt}>
                    <label>Paid By</label>
                    <input
                        id="paidBy"
                        name="paidBy"
                        type="text" 
                    />
                </fieldset>

                <fieldset 
                    className={styles.item} 
                    disabled={!isShared && !isDebt}
                >

                    <label>Paid For</label>
                    <input
                        id="paidFor"
                        name="paidFor"
                        type="text" 
                    />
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