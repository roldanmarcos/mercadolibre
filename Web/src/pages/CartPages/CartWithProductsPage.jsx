import CartWithProducts from '../../components/CartWithProducts/CartWithProducts';
import LoggedInPageTemplate from '../TemplatePages/LoggedInPageTemplate';

const CartWithProductsPage = () => {
    return (
        <LoggedInPageTemplate>
            <CartWithProducts /> 
        </LoggedInPageTemplate>
    );
};

export default CartWithProductsPage;