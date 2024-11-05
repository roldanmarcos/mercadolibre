import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const BasicButton = ({title}) => {
    return (
        <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    button: {
        marginTop: 16,
    },
    buttonText: {
        color: '#3483FA',
        fontSize: 14,
    },
});

export default BasicButton;