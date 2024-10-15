import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import './PaymentMethod.css';

const PaymentMethod = ({ onPurchase }) => { 
    return (
        <div className="paymentMethod">
            <p className="paymentMethodTitle">Elegí cómo pagar</p>
            <div className="inputsData"> 
                <InputWithName name="Name" />
                <InputWithName name="Card Number" />
                <InputWithName name="CVV" />
                <InputWithName name="Expiration date" />
            </div>   
            <div className="buttonShop">
                <Button text="Comprar" onClick={onPurchase} /> 
            </div>
        </div>
    );
};

export default PaymentMethod;


