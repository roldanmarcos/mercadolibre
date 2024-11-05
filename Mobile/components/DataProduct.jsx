import React from "react";
import { StyleSheet, View, Text} from "react-native";

const DataProduct = ({ name, owner }) => {
    return(
        <View style={styles.container}>
            <Text>{name}</Text>
            <Text>Por {owner}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 40,
        width: '100%',
        paddingHorizontal: 5,
        backgroundColor: 'green',
    },
});

export default DataProduct;