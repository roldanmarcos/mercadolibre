import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import ProductInfo from "./ProductInfo";
import CharacteristicsProduct from "./CharacteristicsProduct";
import DescriptionProduct from "./DescriptionProduct";
import RelatedProducts from "./RelatedProducts";
import QuestionProduct from "./QuestionProduct";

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
            <ProductInfo product={product}/>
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
    
});

export default Product;
