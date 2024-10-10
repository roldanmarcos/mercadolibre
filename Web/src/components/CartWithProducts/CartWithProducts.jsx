import CartProductSummary from '../CartProductSummary/CartProductSummary';
import './CartWithProducts.css';
import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';

const CartWithProducts = () => {
    return (
        <div className="CartWithProducts">
            <CartProductSummary/>  
            <CartPurchaseSummary/>
        </div>
    );
};

export default CartWithProducts;