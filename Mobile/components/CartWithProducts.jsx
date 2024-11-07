import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Template from '../components/navigation/Template';
import CartProductMobile from './Product/CartProductMobile';
import BasicButton from './BasicButton';
import Button from './CustomButton'


const CartWithProducts = () => {
    return (
        <Template name="Cart" style={{ flex: 1 }}>  {/* Asegura que el contenedor principal ocupe todo el espacio disponible */}
            <ScrollView 
                contentContainerStyle={styles.scrollViewContent} 
                style={{ flex: 1 }} // Asegura que ScrollView ocupe todo el espacio visible
            > 
                
                <View style={styles.containerProducts}>
                    <Text style={styles.titleProduct}>Productos</Text>
                    <CartProductMobile />
                    <CartProductMobile />
                </View>

                <View style={styles.summaryContainer}> 
                    <View style={styles.summaryRowShipping}>
                        <Text style={styles.summaryText}>Envíos (2)</Text>
                        <Text style={styles.summaryPrice}>$ 109</Text>
                    </View>
                    <View style={styles.summaryRowTotal}>
                        <Text style={styles.totalText}>Total</Text>
                        <Text style={styles.totalPrice}>$ 109.000</Text>
                    </View>
                    <Button title="Comprar" />
                </View>
                
            </ScrollView>
        </Template>
    );
};

const styles = StyleSheet.create({
    scrollViewContent: { 
        paddingBottom: 90,
    },
    containerProducts: {
        width: '90%',
        backgroundColor: "#FFFFFF",
        gap: 24,
        paddingTop: 24,
        paddingBottom: 16,
        paddingHorizontal: 16,
        alignSelf: 'center',
        borderRadius: 8,
        marginVertical: 16,
    },
    titleProduct: { 
        fontSize: 24,
        color: '#333333',
        lineHeight: 18,
        textAlign: 'left',
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#00000024',
    },
    summaryContainer: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 16,
        padding: 16,
        backgroundColor: '#F9F9F9',
        borderRadius: 8,
    },
    summaryRowShipping: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 4,
    },
    summaryRowTotal: { 
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 8,
        paddingBottom: 8,
    },
    summaryText: { 
        fontSize: 18,
        fontWeight: '300',
        color: '#333333',
        lineHeight: 28,
    },
    summaryPrice: { 
        fontSize: 18,
        fontWeight: '300',
        color: '#333333',
        lineHeight: 28,
    },
    totalText: { 
        fontSize: 24,
        fontWeight: '500',
        lineHeight: 28,
        color: '#333333',
    },
    totalPrice: { 
        fontSize: 24,
        fontWeight: '500',
        lineHeight: 28,
        color: '#333333',
    },
});

export default CartWithProducts;
