import styles from './Menu.module.css'
import images from '@assets/icons/index.js'
import Button from '@components/Buttons/Button.jsx'

export default function Expanded() {
    return (
        <>
            <section className={styles.searchSection}>
                <img src={images.search} alt="search icon"></img>
            </section>
            <ul>
                <li><Button 
                        path="/" 
                        text="Home" 
                        icon={images.home} 
                        alt="home icon"
                        size="full"
                    /></li>
                <li><Button 
                        path="/transactions" 
                        text="Transactions" 
                        icon={images.transaction} 
                        alt="transactions icon" 
                        size="full"
                    /></li>
                <li><Button 
                        path="/settlements" 
                        text="Settlements" 
                        icon={images.settlements} 
                        alt="settlements icon" 
                        size="full"
                    /></li>
            </ul>
        </>
    )
}