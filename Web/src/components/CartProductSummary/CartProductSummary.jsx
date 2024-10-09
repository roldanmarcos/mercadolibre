import CartProduct from '../CartProduct/CartProduct';
import './CartProductSummary.css';

const CartProductSummary = () => {
    return (
        <div className="CartProductSummary">
            <p className="productsTitle"> Productos </p>
            <CartProduct nameProduct="Producto 1" owner="Vendedor 1" />
        </div>
    );
};

export default CartProductSummary;