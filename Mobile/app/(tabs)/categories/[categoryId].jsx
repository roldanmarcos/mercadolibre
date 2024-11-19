import React, { useState, useEffect } from "react";
import TemplateWithBack from "../../../components/navigation/TemplateWithBack";
import { FlatList, StyleSheet, View, ActivityIndicator } from "react-native";
import service from "../../../service/Api";
import ProductMobile from "../../../components/Product/ProductMobile";
import { useLocalSearchParams } from "expo-router";

export default function CategoryScreen() {
    const { categoryId } = useLocalSearchParams(); 
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const categoryNames = {
        "c_1": "Beauty",
        "c_2": "Fragrances",
        "c_3": "Furniture",
        "c_4": "Groceries",
        "c_5": "Home Decoration",
        "c_6": "Kitchen Accessories",
        "c_7": "Laptops",
        "c_8": "Shirts",
        "c_9": "Shoes",
        "c_10": "Watches",
        "c_11": "Mobile Accessories",
        "c_12": "Motorcycle",
        "c_13": "Skin Care",
        "c_14": "Smartphones",
        "c_15": "Sports Accessories",
        "c_16": "Sunglasses",
        "c_17": "Tablets",
        "c_18": "Tops",
        "c_19": "Vehicle",
        "c_20": "Bags",
        "c_21": "Dresses",
        "c_22": "Jewellery"
    };

    const categoryName = categoryNames[categoryId];

    const fetchProducts = async (newPage) => {
        try {
            if (newPage === 1) {
                setLoading(true);
            } else {
                setIsLoadingMore(true);
            }
            const response = await service.getProductsByCategory(categoryId,newPage);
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
    }, [page, categoryId]);

    const handleLoadMore = () => {
        if (!isLoadingMore && !loading && page < totalPages) {
            setPage((prevPage) => prevPage + 1);
        }
    };

    return (
        <TemplateWithBack name={categoryName}>
            <View style={styles.container}>
                {loading && page === 1 ? ( 
                    <ActivityIndicator size="large" color="#0000ff" />
                ) : (
                    <FlatList
                        data={products}
                        renderItem={({ item }) => <ProductMobile product={item} />}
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
        </TemplateWithBack>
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
