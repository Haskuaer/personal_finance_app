import styles from '../TransactionForm.module.css'

export default function SettlementsFields({
    persons,
    isShared,
    isDebt,
    initialPaidById,
    initialPaidForId,
    initialSharePercent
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
                    defaultValue={
                        initialPaidById
                        ?? ""
                    }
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
                    defaultValue={
                        initialPaidForId
                        ?? ""
                    }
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
                    id="ownerSharePercent"
                    name="ownerSharePercent"
                    type="number"
                    defaultValue={
                        initialSharePercent
                        ?? ""
                    }
                    step="0.01"
                    min="0"
                    max="100"
                    required={isShared}
                />
            </fieldset>
        </>
    )
}