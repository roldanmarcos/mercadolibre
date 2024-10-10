import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import './PaymentMethod.css';

const PaymentMethod = () => {
    return (
        <div className="paymentMethod">
            <p className="paymentMethodTitle">Elegí cómo pagar</p>
                <InputWithName  name="Name"/>
                <InputWithName name="Name" />
                <InputWithName name="Card Number" />
                <InputWithName name="CVV" />
                <InputWithName name="Expiration date" />

                <div className="buttonShop">
                <Button text="Comprar" />
                </div>
            </div>
    );
};

export default PaymentMethod;

