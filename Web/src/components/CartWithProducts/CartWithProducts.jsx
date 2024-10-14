import CartProductSummary from '../CartProductSummary/CartProductSummary';
import './CartWithProducts.css';
import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';
import { useEffect, useState } from 'react';
import service from '../../service/Api';

const CartWithProducts = () => {

    const [cart, setCart] = useState({user:null, items:[]});
    const [error, setError] = useState(null);

    useEffect (( ) => { 
        const fetchCart = async () => { 
            try { 
                const cart = await service.getCart();
                console.log(cart);
                setCart(cart);
            }
            catch(err) {
                setError(err.message);
        }
    };
    fetchCart();


    },[]);
    return (
        <div className="CartWithProducts">
            <CartProductSummary/>  
            <CartPurchaseSummary/>
        </div>
    );
};

export default CartWithProducts;