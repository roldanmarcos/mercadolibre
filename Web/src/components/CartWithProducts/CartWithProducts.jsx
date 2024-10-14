import './CartWithProducts.css';
import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';
import { useEffect, useState } from 'react';
import service from '../../service/Api';
import CartProduct from '../CartProduct/CartProduct';
import CartEmptyPage from "../CartEmpty/CartEmpty";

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

    if (cart.items.length === 0) {
        return <CartEmptyPage />;
    }
     
    return (
        <div className="CartWithProducts">
            <div className="CartProductSummary">
                <p className="productsTitle"> Productos </p>
                {cart.items.map((item, index) => (
                    <CartProduct
                        key={index}  
                        name={item.product.title} 
                        owner={item.product.owner.name}  
                        priceProduct={item.product.price}
                        price={item.product.shipping}  
                        image={item.product.images[0]}  
                    />
                ))}
            </div>
            <CartPurchaseSummary/>
        </div>
    );
};

export default CartWithProducts;