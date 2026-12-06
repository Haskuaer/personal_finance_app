import styles from '../TransactionForm.module.css'

export default function FlagFields({
    isShared,
    isDebt,
    save,
    onShareChange,
    onDebtChange,
    onSaveChange
}) {
    return (
        <fieldset className={styles.checkbox}>
            <label>
                <input 
                    type="checkbox"
                    checked={isShared}
                    onChange={e => onShareChange(e.target.checked)}
                />
                Shared
            </label>

            <label>
                <input 
                    type="checkbox"
                    checked={isDebt}
                    onChange={e => onDebtChange(e.target.checked)}
                />
                Debt
            </label>

            <label>
                <input 
                    type="checkbox"
                    checked={save}
                    onChange={e => onSaveChange(e.target.checked)}
                />
                Save
            </label>
        </fieldset>
    )
}