import Template from "../../../components/navigation/Template";
import { useAuthContext } from "../../../hooks/AuthContext";
import ProductMobile from "../../../components/Product/ProductMobile";
import { StyleSheet, FlatList } from "react-native";

const LikedProducts = () => {
    const {user, token, handleLogout, handleLogin} = useAuthContext();
    const myProducts= user.products// Obtén las listas del contexto
    

return (
    <Template name={user.name}> 
            <FlatList
                        data={myProducts}
                        renderItem={({ item }) => <ProductMobile product={item} />}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={2}
                        contentContainerStyle={styles.grid}
                        showsVerticalScrollIndicator={false}
                        // onEndReached={handleLoadMore}
                        // onEndReachedThreshold={0.5}
                        // ListFooterComponent={
                        //     isLoadingMore ? <ActivityIndicator size="small" color="#0000ff" /> : null
                        // }
                    />
            </Template>)
}

const styles = StyleSheet.create({
    grid: {
        alignItems: 'center',
        paddingBottom: 80
    },
});


export default LikedProducts;