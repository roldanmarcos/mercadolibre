import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';
import PaymentMethod from '../PaymentMethod/PaymentMethod';
import './Purchase.css';

const Purchase = () => {
    return (
        <div className="Purchase">
            <PaymentMethod />
            <CartPurchaseSummary />
        </div>
    );
};

export default Purchase;


