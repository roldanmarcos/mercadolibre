import TemplateWithBack from "../../../components/navigation/TemplateWithBack";
import { useAuthContext } from "../../../hooks/AuthContext";
import ProductMobile from "../../../components/Product/ProductMobile";
import { StyleSheet, FlatList, View } from "react-native";

const LikedProducts = () => {
    const {user, token, handleLogout, handleLogin} = useAuthContext();
    const purchases= user.purchaseHistory.flatMap(purchase => 
        purchase.items.map(item => item.product))
    

return (
    <TemplateWithBack name="Purchases"> 
    <View style={styles.container}>
            <FlatList
                        data={purchases}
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
                    </View>
            </TemplateWithBack>)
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


export default LikedProducts;