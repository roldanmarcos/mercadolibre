import React from 'react';
import Template from './navigation/Template';
import { View, StyleSheet, Text } from 'react-native';

const Purchase = () => {
    return (
        <Template name="Purchase">
            <View style={styles.containerTop}>
                <View style={styles.priceRow}>
                    <Text style={styles.totalText}>Total</Text>
                    <Text style={styles.totalPrice}>$ 109.000</Text>
                </View>
                <View style={styles.shippingRow}>
                    <Text style={styles.shippingText}>Envío</Text>
                    <Text style={styles.shippingPrice}>$ 109</Text>
                </View>
            </View>
        </Template>
    );
};

const styles = StyleSheet.create({
    containerTop: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        alignSelf: 'center',
        borderRadius: 8,
        marginVertical: 16,
        padding: 16,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 4,
    },
    shippingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 4,
    },

    totalText: {
        fontSize: 24,
        //fontWeight: '500',
        color: '#333333',
    },
    totalPrice: {
        fontSize: 24,
        //fontWeight: '500',
        color: '#333333',
    },
    shippingText: {
        fontSize: 16,
        color: '#666666',
    },
    shippingPrice: {
        fontSize: 16,
        color: '#666666',
    },
});

export default Purchase;
