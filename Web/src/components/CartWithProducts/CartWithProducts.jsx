import './CartWithProducts.css';
import CartPurchaseSummary from '../CartPurchaseSummary/CartPurchaseSummary';
import { useEffect, useState } from 'react';
import service from '../../service/Api';
import CartProduct from '../CartProduct/CartProduct';
import CartEmptyPage from "../CartEmpty/CartEmpty";
import { toast } from 'react-toastify';

const CartWithProducts = () => {
    const [cart, setCart] = useState({ user: null, items: [] });
    const [error, setError] = useState(null);
    const [totalProducts, setTotalProducts] = useState(0);

    useEffect(() => {
        const fetchCart = async () => {
            console.log("Fetching cart...");
            try {
                const cartResponse = await service.getCart();
                console.log("Cart fetched:", cartResponse);
    
                if (cartResponse.items.length === 0) {
                    console.log("El carrito está vacío.");
                }
//
                console.log("la cantidad de artículos del carrito es:" + cartResponse.items.length);
//    
                const updatedItems = await Promise.all(cartResponse.items.map(async (item) => {
                    const productResponse = await service.getProductByID(item.product.id);
                    return {
                        ...item,
                        product: {
                            ...item.product,
                            stock: productResponse.stock,
                            // quantity: item.amount > 0 ? item.amount : 1,
                        },
                    };
                }));
    
                setCart({ ...cartResponse, items: updatedItems });
            } catch (err) {
                console.error("Error fetching cart:", err.message);
                setError(err.message);
            }
        };
        fetchCart();
    }, []);

    const handleDelete = async (productId) => {
        try {
            console.log(`Intentando eliminar el producto con ID: ${productId}`);
            const updatedCartResponse = await service.deleteProductFromCart(productId);
            console.log('Respuesta del servidor:', updatedCartResponse);
    
            if (updatedCartResponse && updatedCartResponse.items) {
                const updatedItems = updatedCartResponse.items.map((item) => ({
                    ...item,
                    product: {
                        ...item.product,
                        quantity: item.amount || 1, // Asegura que tenga valor válido.
                    },
                }));
    
                setCart({ ...updatedCartResponse, items: updatedItems });
            } else {
                console.error("La respuesta del servidor no tiene la estructura esperada.");
            }
        } catch (error) {
            toast.error("Error al eliminar el producto:" + productId);
        }
    };
    
    useEffect(() => {
        console.log("Calculando total con items:", cart.items);
        const total = cart.items.reduce((acc, item) => {
            const price = parseFloat(item.product.price) || 0;
            const quantity = parseFloat(item.product.quantity) || 1; // Cambia esto a || 1
    
            console.log(`Producto: ${item.product.title}, Precio: ${price}, Cantidad: ${quantity}`);
            return acc + price * quantity;
        }, 0);
    
        console.log(`Total calculado: ${total}`);
        setTotalProducts(total);
    }, [cart.items]);
    

    const totalShipping = cart.items.length > 0 
        ? cart.items.reduce((acc, item) => acc + parseFloat(item.product.shipping), 0) 
        : 0;

        const updateAmount = (index, newAmount) => {
            console.log(`Updating amount for index ${index} to ${newAmount}`);

            if (newAmount < 1) return; 
        
            setCart((prevCart) => {
                const updatedItems = [...prevCart.items];
        
                if (updatedItems[index].product.quantity !== newAmount) {
                    updatedItems[index].product.quantity = newAmount;
                    console.log("Cart before update:", prevCart);
                    console.log("Updated items:", updatedItems);
        
                    return {
                        ...prevCart,
                        items: updatedItems,
                    };
                }
        
                return prevCart;
            });
        };

    console.log("Current cart state:", cart);
    const quantityProducts = cart.items.reduce((acc, item) => acc + item.product.quantity, 0);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (cart.items.length === 0) {
        return <CartEmptyPage />;
    }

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
                            quantity={item.product.quantity}
                            onAmountChange={(newAmount) => updateAmount(index, newAmount)}
                            onDelete={() => handleDelete(item.product.id)}
                        />
                        {index < cart.items.length - 1 && <hr className="cart-divider" />}
                    </div>
                ))}
            </div>
            <CartPurchaseSummary
                quantityProducts={quantityProducts}
                quantityShipping={cart.items.length}
                priceProduct={totalProducts}
                priceShipping={totalShipping}
            />
        </div>
    );
};

export default CartWithProducts;
