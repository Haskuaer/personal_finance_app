import styles from '../TransactionForm.module.css'

export default function BasicFields({ 
    subjects,
    activeSubjectId,
    onSubjectChange,
    initialDate,
    initialAmount
}) {
    return (
        <>
            <fieldset className={styles.item}>
                <label htmlFor="date">Date</label>

                <input 
                    id="date"
                    name="date"
                    type="date"
                    defaultValue={
                        initialDate
                        ?? new Date().toLocaleDateString('sv-SE')
                    } 
                    required
                />
            </fieldset>
            
            <fieldset className={styles.item}>
                <label htmlFor="subject">Subject</label>

                <select
                    id="subject"
                    name="subjectId"
                    value={activeSubjectId}
                    onChange={e => onSubjectChange(e.target.value)}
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
                <label htmlFor="amount">Amount</label>
                
                <input
                    id="amount" 
                    name="amount"
                    type="number"
                    defaultValue={
                        initialAmount
                        ?? ""
                    }
                    step="0.01"
                    required
                />
            </fieldset>
        </>
    )
}