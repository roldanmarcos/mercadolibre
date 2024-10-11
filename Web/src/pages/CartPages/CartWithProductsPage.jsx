import CartWithProducts from '../components/CartWithProducts/CartWithProducts';
import LoggedInPageTemplate from './LoggedInPageTemplate'

const CartWithProductsPage = () => {
    return (
        <LoggedInPageTemplate>
            <CartWithProducts /> 
        </LoggedInPageTemplate>
    );
};

export default CartWithProductsPage;