import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Template from '../components/navigation/Template';
import CartProductMobile from './Product/CartProductMobile';
import CustomButton from './CustomButton';


const CartWithProducts = () => {

    const [cart, setCart] = useState({ user: null, items: [] });
    const [error, setError] = useState(null);
    const [totalProducts, setTotalProducts] = useState(0);

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const cartResponse = await service.getCart();
    
                if (cartResponse.items.length === 0) {
                }
    
                const updatedItems = await Promise.all(cartResponse.items.map(async (item) => {
                    const productResponse = await service.getProductByID(item.product.id);
                    return {
                        ...item,
                        product: {
                            ...item.product,
                            stock: productResponse.stock,
                            quantity: item.amount || 1,
                        },
                    };
                }));
    
                setCart({ ...cartResponse, items: updatedItems });
            } catch (err) {
                setError(err.message);
            }
        };
        fetchCart();
    }, []);

    const handleDelete = async (productId) => {
        try {
            await service.deleteProductFromCart(productId);
            const updatedProducts = cart.items.filter(el => el.product.id !== productId);
            setCart({...cart, items: updatedProducts})
        } catch (error) {
            toast.error("Error al eliminar el producto:" + productId);

        }
    };
    
    useEffect(() => {
        const total = cart?.items.reduce((acc, item) => {
            const price = parseFloat(item.product.price) || 0;
            const quantity = parseFloat(item.product.quantity) || 0;
            return acc + (price * quantity);
        }, 0);
        setTotalProducts(total);
    }, [cart?.items]);

    const totalShipping = cart?.items.length > 0 
        ? cart?.items.reduce((acc, item) => acc + parseFloat(item.product.shipping), 0) 
        : 0;

        const updateAmount = (itemId, newAmount) => {

            if (newAmount < 1) return; 
        
            setCart((prevCart) => {
                const updatedItems = [...prevCart.items];
                const index = updatedItems.findIndex((elem) => elem.product.id === itemId);
                if (updatedItems[index].product.quantity !== newAmount) {
                    updatedItems[index].product.quantity = newAmount;
                    return {
                        ...prevCart,
                        items: updatedItems,
                    };
                }
        
                return prevCart;
            });
        };

    const quantityProducts = cart?.items.reduce((acc, item) => acc + item.product.quantity, 0);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (cart?.items.length === 0) {
        return <CartEmptyPage />;
    }



    return (
        <Template name="Cart" style={{ flex: 1 }}> 
            <ScrollView 
                contentContainerStyle={styles.scrollViewContent} 
                style={{ flex: 1 }} 
            > 
                <View style={styles.containerProducts}>
                    <Text style={styles.titleProduct}>Productos</Text>
                    <FlatList
                        data={cart.items}
                        renderItem={({ item }) => <CartProductMobile    name= {item.name}
                                                                        owner={item.product.owner.name}
                                                                        priceProduct={item.product.price}
                                                                        price={item.product.shipping}
                                                                        image={item.product.images[0]}
                                                                        stock={item.product.stock}
                                                                        quantity={item.amount}
                                                                        onAmountChange={(newAmount) => updateAmount(item.product.id, newAmount)}
                                                                        onDelete={() => handleDelete(item.product.id)}
                                                                        productId={item.product.id} />}
                        keyExtractor={(item) => item.id.toString()}
                        />
                       
                    
                        
                </View>

                <View style={styles.summaryContainer}> 
                    <View style={styles.summaryRowShipping}>
                        <Text style={styles.summaryText}>Envíos (2)</Text>
                        <Text style={styles.summaryPrice}>$ 109</Text>
                    </View>
                    <View style={styles.summaryRowTotal}>
                        <Text style={styles.totalText}>Total</Text>
                        <Text style={styles.totalPrice}>$ 109.000</Text>
                    </View>
                    <View style={styles.button}>
                        <CustomButton title="Comprar" />
                    </View>
                </View>
            </ScrollView>
        </Template>
    );
};

const styles = StyleSheet.create({
    scrollViewContent: { 
        paddingBottom: 90,
    },
    containerProducts: {
        width: '90%',
        backgroundColor: "#FFFFFF",
        gap: 24,
        paddingTop: 24,
        paddingBottom: 16,
        paddingHorizontal: 16,
        alignSelf: 'center',
        borderRadius: 8,
        marginVertical: 16,
    },
    titleProduct: { 
        fontSize: 24,
        color: '#333333',
        textAlign: 'left',
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#00000024',
    },
    summaryContainer: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 16,
        padding: 16,
        backgroundColor: '#F9F9F9',
        borderRadius: 8,
    },
    summaryRowShipping: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 4,
    },
    summaryRowTotal: { 
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 8,
        paddingBottom: 8,
    },
    summaryText: { 
        fontSize: 18,
        fontWeight: '300',
        color: '#333333',
    },
    summaryPrice: { 
        fontSize: 18,
        fontWeight: '300',
        color: '#333333',
    },
    totalText: { 
        fontSize: 24,
        // fontWeight: '500',
        color: '#333333',
    },
    totalPrice: { 
        fontSize: 24,
        // fontWeight: '500',
        color: '#333333',
    },
    button: {
        width: '100%',
        height: 34,
        alignSelf: 'center',
    }
});

export default CartWithProducts;
