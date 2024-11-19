import React from "react";
import { TouchableHighlight, View, Text, StyleSheet } from "react-native";
import { useAuthContext } from "../hooks/AuthContext";

const UserMenu = () => {
    const user = useAuthContext();
    const likedProducts = user.likedProducts;

    return (
        <View style={styles.conteiner}>
            <TouchableHighlight style={styles.button} onPress={}>
                <Text style={styles.text}>Liked</Text>
            </TouchableHighlight>
            <TouchableHighlight style={styles.button}>
                <Text style={styles.text}>Sales</Text>
            </TouchableHighlight>
            <TouchableHighlight style={styles.button}>
                <Text style={styles.text}>Purchases</Text>
            </TouchableHighlight>
            <TouchableHighlight style={styles.button}>
                <Text style={styles.text}>My products</Text>
            </TouchableHighlight>

        </View>
    );
}

const styles = StyleSheet.create({
    conteiner: {
        height: 'auto',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    button: {
        height: 66,
        width: '100%',
        backgroundColor: "white",
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        marginTop: 10,
    },
    text: {
        color: '#333333',
        fontSize: 24,
    },
});


export default UserMenu;