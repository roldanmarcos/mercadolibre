import LoggedInPageTemplate from './LoggedInPageTemplate';
import CartEmpty from '../components/CartEmpty/CartEmpty';


const CartEmptyPage = () => {
    return (
        <LoggedInPageTemplate>
             <CartEmpty /> 
        </LoggedInPageTemplate>
    );
};

export default CartEmptyPage;