import TemplateWithBack from "../../../components/navigation/TemplateWithBack";
import { useAuthContext } from "../../../hooks/AuthContext";
import ProductMobile from "../../../components/Product/ProductMobile";
import { StyleSheet, FlatList } from "react-native";

const LikedProducts = () => {
    const {user, token, handleLogout, handleLogin} = useAuthContext();
    const sales = user.salesHistory.map(sale => sale.product)

return (
    <TemplateWithBack name="Sales"> 
            <FlatList
                        data={sales}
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
            </TemplateWithBack>)
}

const styles = StyleSheet.create({
    grid: {
        alignItems: 'center',
        paddingBottom: 80
    },
});


export default LikedProducts;