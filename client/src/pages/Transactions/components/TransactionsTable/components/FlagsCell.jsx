import styles from '../TransactionsTable.module.css'
import icons from '@assets/icons/index.js'
import Button from '@components/Buttons/Button.jsx'

export default function FlexCell({ share, debt, save }) {

    if (!share && !debt && !save) {
        return '—'
    }

    return(
        <div className={styles.flexCell}>
            { share 
                ? <Button 
                    icon={`${icons.share}`} 
                    alt="share icon"
                    variant="ghost"
                    shape="circle"
                    size="small"
                />

                : null
            }

            { debt 
                ? <Button 
                    icon={`${icons.debtMinus}`} 
                    alt="debt icon"
                    variant="ghost"
                    shape="circle"
                    size="small"
                />

                : null
            }

            { save 
                ? <Button 
                    icon={`${icons.save}`} 
                    alt="save icon"
                    variant="ghost"
                    shape="circle"
                    size="small"
                /> 

                : null
                }

            {/* { share ? <Button icon={`${icons.share}`} alt="share icon"/> : null} */}
        </div>
    )
}