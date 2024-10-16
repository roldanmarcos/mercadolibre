import { useState } from 'react';
import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import './PaymentMethod.css';
import service from '../../service/Api'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const PaymentMethod = () => { 

    const [cardNumber, setCardNumber]   = useState('');
    const [expirationDate, setDate]     = useState('');
    const [cvv, setCvv]                 = useState ('');
    const [name, setName]               = useState('');
    const [error, setError]             = useState(null);  
    const navigate = useNavigate()

    const handleOnClick = async () => {
        try {
            await service.purchaseCart(cardNumber, expirationDate, cvv, name);
            toast.success('Compra realizada con éxito');
            navigate('/cart')
        } catch (error) {
            toast.error('Error al realizar la compra: ' + (error.message || "Error desconocido"));
        }
    };
    
    return (
        <div className="paymentMethod">
            <p className="paymentMethodTitle">Elegí cómo pagar</p>
            <div className="inputsData"> 
                <InputWithName  name="Name"
                                value= {name} 
                                onChange={(e) => setName(e.target.value)} />
                <InputWithName name="Card Number" 
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                />
                <InputWithName name="CVV"
                                value= {cvv}
                                onChange={(e) => setCvv(e.target.value)}
                />
                <InputWithName name="Expiration date" 
                                value={expirationDate}
                                onChange={(e) => setDate(e.target.value)}
                />
             </div>   
            <div className="buttonShop">
                <Button text="Comprar" onClick={handleOnClick} /> 
            </div>
        </div>
    );
};

export default PaymentMethod;


