import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Amount = () => {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>-   </Text>
            </TouchableOpacity>
            <Text style={styles.text}>1</Text>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>   +</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 101,
        height: 32,
        backgroundColor: '#ffffff',
        borderRadius: 2,
        borderColor: '#00000040',
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingHorizontal: 10,
    },
    button: {
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 3,
    },
    buttonText: {
        color: '#3483FA',
        fontSize: 16,
    },
    text: {
        color: '#00000099',
        fontSize: 16,
    },
});

export default Amount;