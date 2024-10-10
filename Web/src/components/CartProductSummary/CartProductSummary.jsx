import CartProduct from '../CartProduct/CartProduct';
import './CartProductSummary.css';

const CartProductSummary = () => {
    return (
        <div className="CartProductSummary">
            <p className="productsTitle"> Productos </p>
            <CartProduct nameProduct="Producto 1" owner="Vendedo je" priceProduct = "12" price = "23" />
            <CartProduct nameProduct="Producto 2" owner="Vendedor 1" priceProduct = "12" price = "23" />
        </div>
    );
};

export default CartProductSummary;