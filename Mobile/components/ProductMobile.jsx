import React from "react";
import { Image, StyleSheet, View } from "react-native";
import DataProduct from "./DataProduct";

const ProductMobile = ({ name, owner }) => {
    return(
        <View style={styles.container}>
            <View style={styles.one}>
                <Image style={styles.image}>

                </Image>
            </View>
            <View >
                <DataProduct name={name} owner={owner}/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 284,
        width: 188.5,
        backgroundColor: 'white',
        borderLeftWidth: 1,
        borderBottomWidth: 1,
        borderLeftColor: '#00000040',
        borderBottomColor: '#00000040',
        justifyContent: 'space-between',
    },
    one: {
        height: 142,
        borderBottomWidth: 1,
        borderBottomColor: '#00000040',
    },
    two: {
        height: 142,
    },
    image: {

    },
});

export default ProductMobile;