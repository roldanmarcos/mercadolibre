import React, { useState, useEffect } from "react";
import Template from "../../components/navigation/Template";
import { FlatList, StyleSheet, View } from "react-native";
import service from "../../service/Api";
import ProductMobile from "../../components/Product/ProductMobile";

export default function HomeScreen() {
    const [products, setProducts] = useState([]); // Estado para almacenar productos
    const [loading, setLoading] = useState(true); // Estado para el loading
    const [page, setPage] = useState(1); // Página inicial para cargar productos
    const [totalPages, setTotalPages] = useState(1); // Total de páginas para la paginación
    const [isLoadingMore, setIsLoadingMore] = useState(false); // Estado para verificar si estamos cargando más productos

    // Función para obtener los productos
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const { products, totalPages } = await service.getAllProducts(page);
                console.log('Fetched products:', products);  // Verifica qué productos se están recibiendo
                setProducts(products);
                setTotalPages(totalPages);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
                setIsLoadingMore(false);
            }
        };

        fetchProducts(); // Llama a la función cuando el componente se monta o cambia de página
    }, [page]); // El efecto se ejecuta cada vez que la página cambia

    const handleLoadMore = () => {
        if (!isLoadingMore && page < totalPages && !loading) { // Evita que se cargue más si ya se está cargando
            setIsLoadingMore(true);
            setPage((prevPage) => prevPage + 1);
        }
    };

    return (
        <Template name="Latest updated products">
            <View style={styles.container}>
                    <FlatList
                        data={products}
                        renderItem={({ item }) => <ProductMobile product={item} />} // Pasa los productos a ProductMobile
                        keyExtractor={(item) => item.id}
                        numColumns={2}
                        contentContainerStyle={styles.grid}
                        showsVerticalScrollIndicator={false}
                        onEndReached={handleLoadMore} // Detecta cuando el usuario llega al final
                        onEndReachedThreshold={0.5} // Cargar más cuando esté a la mitad de la lista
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
    },
    grid: {
        alignItems: 'center',
        paddingBottom: 80,
    },
});