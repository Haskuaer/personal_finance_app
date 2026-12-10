import styles from '../TransactionForm.module.css'
import Button from '@components/Buttons/Button.jsx'

export default function ButtonsSection({ purpose, isSubmitting, onClose }) {

    const cancelButton = (
        <Button
            text="Cancel"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
        />
    )

    const submitButton = (
        <Button 
            text={setSubmitLabel(purpose, isSubmitting)}
            variant="primary"
            size="medium"
            type="submit"
            disabled={isSubmitting}
        />
    )

    function setSubmitLabel(purpose, isSubmitting) {
        if (purpose === 'create') {
            return isSubmitting ? 'Adding...' : 'Add'
        } else if (purpose === 'update') {
            return isSubmitting ? 'Updating...' : 'Apply'
        }
    }

    return (
        <section className={styles.buttonSection}>
            {cancelButton}
            {submitButton}
        </section>
    )
}