import React from "react";
import Template from "../components/navigation/Template";
import { StyleSheet, View, Text } from "react-native";
import EmptyCart from "../assets/images/emptyCart.svg";
import CustomButton from "../components/CustomButton";
import { useNavigation } from '@react-navigation/native';

const CartEmptyPage = () => {

    const navigation = useNavigation();

    const goToHome = () => {
        navigation.navigate('home'); // me anda sin el import y sin el const de navigation = useNavigation()
    } 

    return (
        <Template name="Cart">
            <View style={styles.container}>
                <View style={styles.image}>
                    <EmptyCart />
                </View>
                <Text style={styles.text}>Empezá un carrito de compras!</Text>
                <View style={styles.button}>
                <CustomButton title="Descubrir productos" onPress={goToHome}/>
                </View>
            </View>
        </Template>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '90%',
        gap: 24,
        flex: 0.9,
        backgroundColor: '#FFFFFF',
        alignSelf: 'center',
        borderRadius: 8,
        marginVertical: 16,
        marginHorizontal: 10,
        flexDirection: 'column',
        justifyContent: 'center',
    },
    image: {
        width: 111,
        height: 95,
        color: "#666666",
        alignSelf: 'center',
    },
    text: {
        fontSize: 32,
        // fontWeight: 400,
        textAlign: "center",
        color: "#000000",
    },
    button: {
        width: 168,
        height: 34,
        alignSelf: 'center',
    }
});

export default CartEmptyPage;