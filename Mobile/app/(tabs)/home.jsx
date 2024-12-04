import React, { useState, useEffect } from "react";
import Template from "../../components/navigation/Template";
import { FlatList, StyleSheet, View, ActivityIndicator } from "react-native";
import service from "../../service/Api";
import ProductMobile from "../../components/Product/ProductMobile";
import { useIsFocused } from '@react-navigation/native';

export default function HomeScreen() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const isFocused = useIsFocused();

    const fetchProducts = async (newPage) => {
        try {
            if (newPage === 1) {
                setLoading(true);
            } else {
                setIsLoadingMore(true);
            }
            const response = await service.getAllProducts(newPage);
            const { products: newProducts, totalPages: fetchedTotalPages } = response;

            if (newProducts) {

                setProducts((prevProducts) =>
                    newPage === 1 ? newProducts : [...prevProducts, ...newProducts]
                );
                setTotalPages(fetchedTotalPages || 1);
            } else {
                console.error("No products found in response:", response);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setLoading(false);
            setIsLoadingMore(false);
        }
    };

    useEffect(() => {
        fetchProducts(page);
    }, [page, isFocused]);

    const handleLoadMore = () => {
        if (!isLoadingMore && !loading && page < totalPages) {
            setPage((prevPage) => prevPage + 1);
        }
    };

    return (
        <Template name="Latest updated products">
            <View style={styles.container}>
                {loading && page === 1 ? ( 
                    <ActivityIndicator size="large" color="#3483FA" />
                ) : (
                    <FlatList
                        data={products}
                        renderItem={({ item }) => <ProductMobile product={item}/>}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={2}
                        contentContainerStyle={styles.grid}
                        showsVerticalScrollIndicator={false}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={
                            isLoadingMore ? <ActivityIndicator size="small" color="#0000ff" /> : null
                        }
                    />
                )}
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
    },
    grid: {
        alignItems: 'center',
        paddingBottom: 80
    },
});
