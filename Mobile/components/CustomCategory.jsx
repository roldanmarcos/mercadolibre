import React from "react";
import { StyleSheet, Text, TouchableOpacity, Image } from "react-native";

const CustomCategory = ({title, image}) => {
    return (
        <TouchableOpacity style={styles.button}>
            <Image source={image}/>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    button: {
        width: 184.5,
        height: 106,
        backgroundColor: "white",
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
    },
    buttonText: {
        color: 'black',
        fontSize: 18,
    },
});

export default CustomCategory;