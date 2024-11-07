import React from "react";
import Template from "../../components/navigation/Template"
import { FlatList, StyleSheet, View } from "react-native";
import ProductMobile from "../../components/Product/ProductMobile";

const products = Array(20).fill({});

export default function HomeScreen() {
    return (
        <Template name="Latest updated products">
            <View style={styles.container}>
            <FlatList
                data={products}
                renderItem={() => <ProductMobile />}
                keyExtractor={(item, index) => index.toString()}
                numColumns={2}
                contentContainerStyle={styles.grid}
                showsVerticalScrollIndicator={false}
            />
            </View>
        </Template>
    );
}

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        borderRadius: 8,
        marginVertical: 16,
        marginHorizontal: 10,
        overflow: 'hidden',
        backgroundColor: 'white',
    },
    grid: {
        alignItems: 'center',
    },
    item: {
        flex: 1,
        margin: 8,
    },
});