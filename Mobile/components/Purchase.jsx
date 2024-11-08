import React from 'react';
import Template from './navigation/Template';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import InputWithName from  './Inputs/InputWithName';
import CustomButton from './CustomButton';

const Purchase = ({totalPrice, priceShipping}) => {
    return (
        <Template name="Purchase">
            <ScrollView contentContainerStyle={styles.scrollViewContent} 
                style={{ flex: 1 }} 
            >
            <View style={styles.containerTop}>
                <View style={styles.priceRow}>
                    <Text style={styles.totalText}>Total</Text>
                    <Text style={styles.totalPrice}>{totalPrice}</Text>
                </View>
                <View style={styles.shippingRow}>
                    <Text style={styles.shippingText}>Envío</Text>
                    <Text style={styles.shippingPrice}>{priceShipping}</Text>
                </View>
            </View>
            <View style={styles.containerBottom}>
                <Text style={styles.paymentTitle}>Elegí cómo pagar</Text>
                
                <InputWithName title="Name" placeholder="Ingrese su nombre..." />
                <InputWithName title="Card Number" placeholder="Ingrese cardNumber" />
                <InputWithName title="CVV" placeholder="Ingrese CVV..." />
                <InputWithName title="Expiration date" placeholder="Ingrese fecha de vencimiento..." />

                <CustomButton title= "Comprar" /> 
            </View>
            </ScrollView>
        </Template>
    );
};

const styles = StyleSheet.create({
    scrollViewContent: { 
        paddingBottom: 90,
    },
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
        color: '#333333',
    },
    totalPrice: {
        fontSize: 24,
        color: '#333333',
    },
    shippingText: {
        fontSize: 18,
        color: '#666666',
    },
    shippingPrice: {
        fontSize: 18,
        color: '#666666',
    },
    containerBottom: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 16,
        gap: 24,
        paddingTop: 16,
        paddingBottom: 16,
        paddingHorizontal: 16,
        alignSelf: 'center',
        borderRadius: 8,
        marginVertical: 16,
        backgroundColor: '#F9F9F9',
        borderRadius: 8,
    },
    paymentTitle: {
        fontSize: 24,
        color: '#333333',
        textAlign: 'left',
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#00000024',
    },
    buyButton: {
        marginTop: 16,
        backgroundColor: '#007BFF',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
});

export default Purchase;

