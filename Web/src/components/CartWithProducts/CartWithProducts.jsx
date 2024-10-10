import CartProductSummary from '../CartProductSummary/CartProductSummary';
import './CartWithProducts.css';
import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';

const CartWithProducts = () => {
    return (
        <div className="CartWithProducts">
            {/* <CartProductSummary/>   */}
            <CartPurchaseSummary quantityProducts ="2" quantityShipping = "2" />
        </div>
    );
};

export default CartWithProducts;