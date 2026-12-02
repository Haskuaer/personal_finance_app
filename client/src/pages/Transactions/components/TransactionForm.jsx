import { useState } from 'react'

import styles from './TransactionForm.module.css'

export default function TransactionForm() {

    const [isShared, setIsShared] = useState(false)
    const [isDebt, setIsDebt] = useState(false)
    const [save, setSave] = useState(false)

    return (
        <form>
            <section className={styles.addTransaction}>

                <fieldset id="date" className={styles.item}>
                    <label>Date</label>
                    <input type="date" defaultValue={new Date().toLocaleDateString('sv-SE')} />
                </fieldset>
                
                <fieldset id="subject" className={styles.item}>
                    <label>Subject</label>
                    <input type="text" />
                </fieldset>

                <fieldset id="amount" className={styles.item}>
                    <label>Amount</label>
                    <input type="number" />
                </fieldset>

                <fieldset  className={styles.item}>
                    <label>Category</label>
                    <select id="category" name="category">
                        <option value="shopping">Shopping</option>
                        <option value="service">Service</option>
                    </select>
                </fieldset>

                <fieldset id="subcategory" className={styles.item}>
                    <label>Subcategory</label>
                    <input type="text" />
                </fieldset>

                <fieldset className={styles.item}>
                    {/* EMPTY */}
                </fieldset>

                <fieldset id="paidBy" className={styles.item} disabled={!isShared && !isDebt}>
                    <label>Paid By</label>
                    <input type="text" />
                </fieldset>

                <fieldset id="paidFor" className={styles.item} disabled={!isShared && !isDebt}>
                    <label>Paid For</label>
                    <input type="text" />
                </fieldset>

                <fieldset className={styles.item} disabled={!isShared}>
                    <label>Share %</label>
                    <input type="number" />
                </fieldset>

                <fieldset className={styles.item}>
                    {/* EMPTY */}
                </fieldset>

                <fieldset id="description" className={`${styles.item} ${styles.description}`}>
                    <label>Description</label>
                    <textarea></textarea>
                </fieldset>

                <fieldset className={styles.checkbox}>
                    <label>
                        <input 
                            type="checkbox"
                            checked={isShared}
                            onChange={e => setIsShared(e.target.checked)}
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
        </form>
    )
}