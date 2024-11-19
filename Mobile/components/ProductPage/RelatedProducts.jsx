import React from "react";
import SectionWithName from "./SectionWithName";
import { View, StyleSheet, FlatList } from "react-native";
import ProductMobile from "../Product/ProductMobile";

const RelatedProducts = () => {

    const exampleProduct = {
        id: '1',
        price: 120.00,
        images: ['https://static.elcorreo.com/www/multimedia/201911/18/media/cortadas/reagan-macneil-R9sG58ndcQXncQCLCsQqnqI-984x608@El%20Correo.jpg'],
        owner: {
            name: 'John Doe',
        },
    };

    const products = [exampleProduct, exampleProduct, exampleProduct, exampleProduct];

    return (
        <SectionWithName title="Related Products">
            <View style={styles.container}>
            <FlatList
                data={products}
                nestedScrollEnabled 
                renderItem={({ item }) => (
                    <View style={styles.product}>
                        <ProductMobile product={item} />
                    </View>
                )}
                keyExtractor={(item, index) => index.toString()}
                numColumns={2}
                contentContainerStyle={styles.grid}
            />
            </View>
        </SectionWithName>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 0,
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#00000040',
    },
    grid: {
        alignItems: 'center',
    },
});

export default RelatedProducts;