import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Amount = () => {

    return (
        <View style={styles.conteiner}>
            <TouchableOpacity style={styles.button}>-</TouchableOpacity>
            <Text style={styles.text}>1</Text>
            <TouchableOpacity style={styles.button}>+</TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    conteiner: {
        width: 101,
        height: 32,
        backgroundColor: '#ffffff',
        borderRadius: 2,
        borderColor: '#00000040',
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        gap: 12,
        padding: 10,
    },
    button: {
        color: '#3483FA',
    },
    text: {
        color: '#00000099',
    },

});

export default Amount;