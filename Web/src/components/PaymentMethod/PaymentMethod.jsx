import InputWithName from '../InputWithName/InputWithName';
import './PaymentMethod.css';

const PaymentMethod = () => {
    return (
        <div className="paymentMethod">
            <p className="paymentMethodTitle">Elegí cómo pagar</p>
            <div className= "paymentMethodBody">

                <InputWithName> </InputWithName>



             </div>        
        </div>
    );
};

export default PaymentMethod;

