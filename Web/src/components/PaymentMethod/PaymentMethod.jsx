import { useState } from 'react';
import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import './PaymentMethod.css';

const PaymentMethod = () => { 

    const [cardNumber, setCardNumber]   = useState('');
    const [expirationDate, setDate]     = useState('');
    const [cvv, setCvv]                 = useState ('');
    const [name, setName]               = useState('');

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
                <Button text="Comprar" /> 
            </div>
        </div>
    );
};

export default PaymentMethod;


