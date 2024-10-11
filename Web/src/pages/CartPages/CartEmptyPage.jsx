import LoggedInPageTemplate from '../TemplatePages/LoggedInPageTemplate';
import CartEmpty from '../../components/CartEmpty/CartEmpty';


const CartEmptyPage = () => {
    return (
        <LoggedInPageTemplate>
             <CartEmpty /> 
        </LoggedInPageTemplate>
    );
};

export default CartEmptyPage;