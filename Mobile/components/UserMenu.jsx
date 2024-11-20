import React from "react";
import { TouchableHighlight, View, Text, StyleSheet, FlatList } from "react-native";
import { useAuthContext } from "../hooks/AuthContext";
import Template from "./navigation/Template";
import ProductMobile from "./Product/ProductMobile";
import { useNavigation, useRouter } from "expo-router";

const UserMenu = () => {
    const router = useRouter()


    return (
        <View style={styles.conteiner}>
            <TouchableHighlight style={styles.button}  onPress={() => router.push('/(tabs)/user/likedProducts')} > 
                <Text style={styles.text}>Liked</Text>
            </TouchableHighlight>
            <TouchableHighlight style={styles.button} onPress={() => router.push('/(tabs)/user/sales')}>
                <Text style={styles.text}>Sales</Text>
            </TouchableHighlight>
            <TouchableHighlight style={styles.button} onPress={() => router.push('/(tabs)/user/purchase')}>
                <Text style={styles.text}>Purchases</Text>
            </TouchableHighlight>
            <TouchableHighlight style={styles.button} onPress={() => router.push('/(tabs)/user/myProducts')}>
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