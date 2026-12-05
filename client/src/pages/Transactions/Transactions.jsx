import { useState } from 'react'

import styles from './Transactions.module.css'
import images from '@assets/icons/index.js'
import { useFetch } from '@hooks/useFetch.js'
import { getTransactions } from '@api/transactions.api.js'
import Button from '@components/Buttons/Button.jsx'
import Modal from '@components/Modal/Modal.jsx'
import TransactionsTable from './components/TransactionsTable/TransactionsTable.jsx'
import TransactionForm from './components/TransactionForm.jsx'


export default function Transactions() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const { data, loading, error, refetch } = useFetch(getTransactions)

    return (
        <>
            <section className={styles.actionSection}>
                <Button 
                    icon={images.sort} 
                    alt="sort icon" 
                    size="small"
                    shape="circle"
                />
                <Button 
                    icon={images.filter} 
                    alt="filter icon"
                    size="small"
                    shape="circle"
                />
                <Button 
                    icon={images.searchSm} 
                    alt="search icon" 
                    size="small"
                    shape="circle"
                />
                <Button 
                    icon={images.importIcon} 
                    alt="import icon"
                    size="small" 
                    shape="circle"
                />
                <Button 
                    icon={images.plus} 
                    alt="plus icon" 
                    size="small"
                    shape="circle"
                    onClick={() => { setIsModalOpen(true) }}
                />
            </section>

            <TransactionsTable data={data} loading={loading} error={error}/>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)}
                icon={images.transaction}
                alt="Add transaction icon"
                header="Add transaction"
                text="Add manually a new transaction"
            >

                <TransactionForm onSuccess={() => {
                    refetch()
                    setIsModalOpen(false)
                }} />
                
            </Modal>
        </>
    )
}