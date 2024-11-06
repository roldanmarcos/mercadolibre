import React from "react";
// import Inter from "../../assets/fonts/Inter_18pt-Regular.ttf";
import { StyleSheet, View, Text } from "react-native";

const DataProduct = ({ product }) => {
    return(
        <View style={styles.container}>
        {/* <Link className="producto" key={product.id} to={`/product/${product.id}`}> */}
            {/* <Text style={styles.productName}>{product.title}</Text> */}
            <Text style={styles.productName}>Green and Black Glasses</Text>
        {/* </Link> */}
        {/* <Link className="producto" key={product.owner.id} to={`/user/${product.owner.id}`}> */}
            {/* <Text style={styles.owner}>Por {product.owner.name}</Text> */}
            <Text style={styles.owner}>Por Emily Johnson</Text>
        {/* </Link> */}
    </View>
    );
};

const styles = StyleSheet.create({
    container: { 
        height: 40,
        gap: 4,
        flexDirection: "column", 
        justifyContent: "center",
        alignItems: "flex-start",
        marginBottom: 10,
        // fontFamily: "Inter",
    },
    productName: {
        fontSize: 14,
        // fontWeight: 400,
        lineHeight: 18,
        margin: 0,
        textAlign: "left",
        color: "#000000",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
    },
    owner: {
        margin: 0,
        color: "#666666",
        fontSize: 13,
        // fontWeight: 300,
        lineHeight: 18,
        textAlign: "left",
    },
    // producto: {
    //     textDecoration: "none";
    //     color: "inherit";
    // },
    // producto :hover {
    //     textDecoration: "none",
    //     color: "inherit",
    // }
});

export default DataProduct;