import React from "react";
import Template from "../../components/navigation/Template";
import InputSearch from "../../components/Inputs/InputSearch";
import { FlatList, StyleSheet, View, Text, Image } from "react-native";
import NoResultsFound from "../../assets/images/NoResultsFound.svg";
import ProductMobile from "../../components/Product/ProductMobile"; 

const products = [];

export default function Search() {
    return (
        <Template name="Search">
            <View style={styles.container}>
                <InputSearch />
                <FlatList
                    data={products}
                    renderItem={() => <ProductMobile />}
                    keyExtractor={(item, index) => index.toString()}
                    numColumns={2}
                    contentContainerStyle={styles.productsContainer}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.noResultsContainer}>
                            <Image source={NoResultsFound}></Image>
                            <Text style={styles.noResultsText}>No results found</Text>
                        </View>
                    }
                />
            </View>
        </Template>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
    },
    productsContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 80,
    },
    noResultsContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    noResultsText: {
        marginTop: 10,
        fontSize: 32,
        color: 'gray',
    },
});