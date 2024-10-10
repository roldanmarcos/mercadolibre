import CartPurchaseSummaryWithoutButtonShop from '../CartPurchaseSummaryWithoutButtonShop/CartPurchaseSummartyWithoutButtonShop';
import PaymentMethod from '../PaymentMethod/PaymentMethod';
import './Purchase.css';

const Purchase = () => {
    return (
        <div className="Purchase">
            <PaymentMethod />
            <CartPurchaseSummaryWithoutButtonShop/>
        </div>
    );
};

export default Purchase;


