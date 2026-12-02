import { useState } from 'react'

import styles from './Transactions.module.css'
import images from '@assets/icons/index.js'

import ActionButton from '@components/Buttons/ActionButton/ActionButton.jsx'
import Modal from '@components/Modal/Modal.jsx'
import TransactionsTable from './components/TransactionsTable/TransactionsTable.jsx'
import TransactionForm from './components/TransactionForm.jsx'


export default function Transactions() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <section className={styles.actionSection}>
                <ActionButton image={images.sort} alt="sort icon" />
                <ActionButton image={images.filter} alt="filter icon" />
                <ActionButton image={images.searchSm} alt="search icon" />
                <ActionButton image={images.importIcon} alt="import icon" />
                <ActionButton image={images.plus} alt="plus icon" onClick={() => { console.log('Button clicked'); setIsModalOpen(true) }}/>
            </section>

            <TransactionsTable />

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)}
                icon={images.transaction}
                alt="Add transaction icon"
                header="Add transaction"
                text="Add manually a new transaction"
            >

                <TransactionForm />
                
            </Modal>
        </>
    )
}