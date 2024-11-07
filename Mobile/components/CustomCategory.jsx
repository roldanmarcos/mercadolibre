import React from "react";
import { StyleSheet, Text, TouchableOpacity, Image, Dimensions } from "react-native";

// Obtener el ancho de la pantalla
const { width } = Dimensions.get('window');

const CustomCategory = ({title, image}) => {
    return (
        <TouchableOpacity style={styles.button}>
            <Image source={image} style={styles.image} />
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: width * 0.45,  // 45% del ancho de la pantalla
        height: width * 0.45 * 0.6,  // Alto proporcional al ancho (60%)
        backgroundColor: "white",
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        margin: 4,
    },
    image: {
        width: '70%',
        height: '60%',
        resizeMode: 'contain',
    },
    buttonText: {
        color: 'black',
        fontSize: 18,
    },
});

export default CustomCategory;