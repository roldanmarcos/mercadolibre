import React from "react";
import { View, StyleSheet, Image, Text, FlatList } from "react-native";
import CustomButton from "../CustomButton";
import DataProduct from "../Product/DataProduct";
import service from "../../service/Api"
import Toast from "react-native-toast-message";
import { useAuthContext } from "../../hooks/AuthContext";

const ProductInfo = ({ product }) => {
    const priceDivided = product.price ? (product.price / 12).toFixed(2) : '0.00';
    const productShipping = product.shipping.price ? product.shipping.price.toFixed(2) : '0.00';

    const {user, token, handleLogout, handleLogin} = useAuthContext()
    
    const handleAddProduct = () => {
        if (user) {
            try {
                const response = service.addProductToCart(product.id, 1)
                Toast.show({
                    type: 'success',
                    position: 'top',
                    text1: 'Producto añadido con éxito',
                    visibilityTime: 3000,
                })
            } catch (error) {
                console.log(error)
            }
        } else {
            Toast.show({
                type: 'error',
                position: 'top',
                text1: 'Inicie sesion para agregar productos al carrito',
                visibilityTime: 3000,
            });
        }
    } 

    return (
        <View style={styles.container}>
            <DataProduct product={product} />
            <View style={styles.photoContainer}>
                <Image 
                    source={{ uri: product.images[0] }} 
                    style={{ width: '100%', height: '100%' }} 
                    resizeMode="contain" />
            </View>
            <View style={styles.otherPhotosContainer}>
                <FlatList
                    data={product.images}
                    keyExtractor={(item) => item.id}
                    horizontal
                    renderItem={({ item }) => (
                        <Image
                            source={{ uri: item }}
                            style={{width: 60, height: 60}}
                        />
                    )}
                />
                {/* <View style={{ backgroundColor: 'black', width: 60, height: 60 }}></View>
                <View style={{ backgroundColor: 'black', width: 60, height: 60 }}></View>
                <View style={{ backgroundColor: 'black', width: 60, height: 60 }}></View> */}
            </View>
            <View style={styles.prices}>
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.installments}>En 12 cuotas de ${priceDivided}</Text>
            </View>
            <View style={styles.shippingContainer}>
                <Text style={styles.shipping}>Shipping: ${productShipping}</Text>
            </View>
            <CustomButton title="Add to cart"  onPress={handleAddProduct}/>
        </View>
    );
}

const styles = StyleSheet.create ({
    container: {
        gap: 10,
    },  
    photoContainer: {
        height: 200,
    },
    otherPhotosContainer: {
        height: 80,
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        paddingLeft: 10,
    },
    prices: {
        gap: 4,
    },
    price: {
        fontSize: 18,
        color: "#000000",
        lineHeight: 18,
        textAlign: "left",
    },
    installments: {
        fontSize: 14,
        lineHeight: 18,
        textAlign: "left",
        color: "#00A650",
    },
    shippingContainer: {
    },
    shipping: {
        fontSize: 16,
    }
});

export default ProductInfo;