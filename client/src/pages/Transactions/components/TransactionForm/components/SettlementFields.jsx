import styles from '../TransactionForm.module.css'

export default function SettlementsFields({
    persons,
    isShared,
    isDebt 
}) {
    const hasSettlement = isShared || isDebt

    return (
        <>
            <fieldset 
                className={styles.item} 
                disabled={!hasSettlement}
            >

                <label>Paid By</label>
                <select
                    id="paidBy"
                    name="paidById"
                    defaultValue=""
                    required={hasSettlement}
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
                disabled={!hasSettlement}
            >

                <label>Paid For</label>
                <select
                    id="paidFor"
                    name="paidForId"
                    defaultValue=""
                    required={hasSettlement}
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
        </>
    )
}