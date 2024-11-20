import React, { useState } from "react";
import { View, StyleSheet, Image, Text, FlatList } from "react-native";
import CustomButton from "../CustomButton";
import DataProduct from "../Product/DataProduct";
import InputAmount from "../Inputs/InputAmount";

const ProductInfo = ({ product }) => {
    const priceDivided = product.price ? (product.price / 12).toFixed(2) : '0.00';
    const productShipping = product.shipping.price ? product.shipping.price.toFixed(2) : '0.00';
    const productStock= product.stock;
    const [productQuantity, setProductQuantity] = useState(1); 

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
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    // nestedScrollEnabled 
                    renderItem={({ item }) => (
                        <Image
                            source={{ uri: item }}
                            style={styles.otherPhoto}
                        />
                    )}
                />
            </View>
            <View style={styles.prices}>
                <Text style={styles.price}>${(product.price).toFixed(2)}</Text>
                <Text style={styles.installments}>En 12 cuotas de ${priceDivided}</Text>
            </View>
            <View style={styles.shippingContainer}>
                <Text style={styles.shipping}>Shipping: ${productShipping}</Text>
            </View>
            <InputAmount 
                quantity={productStock}
                onChange={(selectedQuantity) => setProductQuantity(selectedQuantity)} 
                style={styles.input}
            />
            <CustomButton title="Add to cart" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 10,
        position: "relative",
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
    otherPhoto: {
        width: 60,
        height: 60,
        borderWidth: 1,
        borderColor: '#00000040',
        borderRadius: 2, 
        marginRight: 8,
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
    },
    input: {
        // overflow: 'visible',
        // position: 'absolute',
    }
});

export default ProductInfo;
