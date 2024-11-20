import React, { useState, useEffect } from "react";
import SectionWithName from "./SectionWithName";
import { View, StyleSheet, FlatList } from "react-native";
import ProductMobile from "../Product/ProductMobile";
import service from "../../service/Api"

const RelatedProducts = ({ product }) => {
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const products = await service.getRelatedProducts(product.id);
                setRelatedProducts(products);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(err.message);
            }
        };

        fetchProducts();
    }, [product]);

    return (
        <SectionWithName title="Related Products">
            <View style={styles.parent}>
                <View style={styles.container}>
                    <FlatList
                        data={relatedProducts.slice(0, 4)}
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
            </View>
        </SectionWithName>
    );
};

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#00000040',
    },
    grid: {
        alignItems: 'center',
    },
    parent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default RelatedProducts;