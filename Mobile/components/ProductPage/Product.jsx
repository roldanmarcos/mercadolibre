import React from "react";
import { ScrollView, StyleSheet, View, Image, Text } from "react-native";
import DataProduct from "../Product/DataProduct";
import CustomButton from "../CustomButton";
import DescriptionProduct from "./DescriptionProduct";
import QuestionProduct from "./QuestionProduct";
import RelatedProducts from "./RelatedProducts";
import CharacteristicsProduct from "./CharacteristicsProduct";

const Product = () => {

    const owner = {
        name: "Sophie Jonson"
    };
    const product = {
        title: "Green And Black Thong",
        owner: owner,
        price: 100,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum at explicabo eligendi cumque porro amet, libero nesciunt! Iusto consequatur veniam corrupti. Animi deserunt cum reiciendis quae laudantium impedit placeat molestias?"
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <DataProduct product={product} />
            <View style={styles.photoContainer}>
                <Image />
            </View>
            <View style={styles.otherPhotosContainer}>
                <View style={{ backgroundColor: 'black', width: 60, height: 60 }}></View>
                <View style={{ backgroundColor: 'black', width: 60, height: 60 }}></View>
                <View style={{ backgroundColor: 'black', width: 60, height: 60 }}></View>
            </View>
            <View style={styles.prices}>
                <Text style={styles.price}>$ {product.price}</Text>
                <Text style={styles.installments}>En 12 cuotas de $ 10</Text>
            </View>
            <View style={styles.shippingContainer}>
                <Text style={styles.shipping}>Shipping: $ 65,16</Text>
            </View>
            <CustomButton title="Add on cart" />
            <View style={styles.characteristicsContainer}>
                <Text style={styles.characteristics}>color: rosita</Text>
            </View>
            <CharacteristicsProduct />
            <DescriptionProduct product={product}/>
            <RelatedProducts />
            <QuestionProduct />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
    },
    scrollContent: {
        padding: 10,
        gap: 10,
        paddingBottom: 90,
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

export default Product;
