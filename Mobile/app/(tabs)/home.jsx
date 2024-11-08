import React, { useState, useEffect } from "react";
import Template from "../../components/navigation/Template";
import { FlatList, StyleSheet, View, ActivityIndicator } from "react-native";
import service from "../../service/Api";
import ProductMobile from "../../components/Product/ProductMobile";

export default function HomeScreen() {
    const [products, setProducts] = useState([]); // Estado para almacenar productos
    const [loading, setLoading] = useState(true); // Estado para el loading inicial
    const [page, setPage] = useState(1); // Página inicial para cargar productos
    const [totalPages, setTotalPages] = useState(1); // Total de páginas para la paginación
    const [isLoadingMore, setIsLoadingMore] = useState(false); // Estado para verificar si estamos cargando más productos

    // Función para obtener los productos
    const fetchProducts = async (newPage) => {
        try {
            console.log(`Fetching products for page: ${newPage}`); // Verifica la página solicitada

            if (newPage === 1) {
                setLoading(true);  // Muestra un loading general al iniciar
            } else {
                setIsLoadingMore(true); // Muestra un loading para paginación
            }

            const response = await service.getAllProducts(newPage);
            const { products: newProducts, totalPages: fetchedTotalPages } = response;

            // Verifica que los productos realmente se obtuvieron antes de actualizar el estado
            if (newProducts) {
                console.log(`Received products for page ${newPage}:`, newProducts);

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
        fetchProducts(page); // Llama a la función cuando el componente se monta o cambia de página
    }, [page]);

    const handleLoadMore = () => {
        if (!isLoadingMore && !loading && page < totalPages) {
            setPage((prevPage) => prevPage + 1);
        }
    };

    return (
        <Template name="Latest updated products">
            <View style={styles.container}>
                {loading && page === 1 ? ( // Muestra el loader principal si es la primera página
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
                        } // Loader para paginación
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
