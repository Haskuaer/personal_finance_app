import Modal from '@components/Modal/Modal.jsx'
import icons from '@assets/icons/index.js'
import { createTransaction } from '@api/transactions.api.js'
import TransactionForm from '../TransactionForm/TransactionForm.jsx'

export default function AddModal({isOpen, onClose, onSuccess}) {
    return (
        <Modal 
            isOpen={isOpen} 
            onClose={onClose}
            icon={icons.transaction}
            alt="add transaction icon"
            header="Add transaction"
            text="Add manually a new transaction"
        >

            <TransactionForm onSuccess={onSuccess} action={createTransaction} purpose="create" onClose={onClose}/>
            
        </Modal>
    )
}