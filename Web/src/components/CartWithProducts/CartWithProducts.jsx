import './CartWithProducts.css';
import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';
import { useEffect, useState } from 'react';
import service from '../../service/Api';
import CartProduct from '../CartProduct/CartProduct';
import CartEmptyPage from "../CartEmpty/CartEmpty";

const CartWithProducts = () => {
    const [cart, setCart] = useState({ user: null, items: [] });
    const [error, setError] = useState(null);
    const [totalProducts, setTotalProducts] = useState(0);
    useEffect(() => {
        const fetchCart = async () => {
            try {
                const cartResponse = await service.getCart();
                console.log(cartResponse);

                const updatedItems = await Promise.all(cartResponse.items.map(async (item) => {
                    const productResponse = await service.getProductByID(item.product.id);
                    return {
                        ...item,
                        product: {
                            ...item.product,
                            stock: productResponse.stock,
                            quantity: item.amount || 1
                        }
                    };
                }));

                setCart({ ...cartResponse, items: updatedItems });
            } catch (err) {
                setError(err.message);
            }
        };
        fetchCart();
    }, []);

    useEffect(() => {
        const total = cart.items.reduce((acc, item) => acc + (parseFloat(item.product.price) * item.product.quantity), 0);
        setTotalProducts(total);
    }, [cart.items]);

    if (cart.items.length === 0) {
        return <CartEmptyPage />;
    }

    const quantityProducts = cart.items.length;
    const totalShipping = cart.items.reduce((acc, item) => acc + parseFloat(item.product.shipping), 0);

    const updateAmount = (index, newAmount) => {
        const updatedItems = [...cart.items];
        updatedItems[index].product.quantity = newAmount;
        setCart({ ...cart, items: updatedItems });
    };

    return (
        <div className="CartWithProducts">
            <div className="CartProductSummary">
                <p className="productsTitle"> Productos </p>
                {cart.items.map((item, index) => (
                    <div key={index}>
                        <CartProduct
                            name={item.product.title}
                            owner={item.product.owner.name}
                            priceProduct={item.product.price}
                            price={item.product.shipping}
                            image={item.product.images[0]}
                            stock={item.product.stock}
                            quantity={item.amount} // Aquí pasamos la cantidad inicial
                            onAmountChange={(newAmount) => updateAmount(index, newAmount)}
                        />
                        {index < cart.items.length - 1 && <hr className="cart-divider" />}
                    </div>
                ))}
            </div>
            <CartPurchaseSummary
                quantityProducts={quantityProducts}
                quantityShipping={quantityProducts}
                priceProduct={totalProducts}
                priceShipping={totalShipping}
            />
        </div>
    );
};

export default CartWithProducts;