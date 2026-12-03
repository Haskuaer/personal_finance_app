import images from '@assets/icons/index.js'
import Button from '@components/Buttons/Button.jsx'

export default function Collapsed() {
    return(
        <ul>
            <li><Button 
                    path="/" 
                    icon={images.home} 
                    alt="home icon" 
                    size="small" 
                    shape="square"
                /></li>
            <li><Button 
                    path="/transactions" 
                    icon={images.transaction} 
                    alt="transactions icon" 
                    size="small"
                    shape="square"
                /></li>
            <li><Button 
                    path="/settlements" 
                    icon={images.settlements} 
                    alt="settlements icon" 
                    size="small"
                    shape="square"
                /></li>
        </ul>
    )
}