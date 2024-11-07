import React from 'react';
import { View, Text, StyleSheet} from 'react-native';
import DataProduct from './DataProduct';
import Amount from '../Amount';
import BasicButton from '../BasicButton';


// const CartProductMobile = ({ name, price, priceProduct, image, owner, stock, onAmountChange, quantity, onDelete, productId}) => {
    const CartProductMobile = ({ name, price, priceProduct, image, owner, stock, quantity, productId}) => {
        //   const [amount, setAmount] = useState(quantity || 1);
        // localStorage.setItem('amount', amount)
        // const totalPrice = priceProduct * amount;
        //  useEffect(() => {
        //     onAmountChange(amount);
        // }, [amount, onAmountChange]);
        
        return (
                <View style={styles.container}>
                    <View style={styles.top}>
                        <View style={styles.infoContainer}>
                            <View style={styles.imagenBrat} />
                            <View style={styles.info}>
                            <DataProduct name={name} owner={owner} style={styles.dataProduct} />
                            <BasicButton title="Eliminar"/>
                            </View>
                        </View>
                        <View style={styles.amountPriceContainer}>
                            <Amount style={styles.amount} />
                            <Text style={styles.topPrice}>$ {price}</Text>
                        </View>
                    </View>
                    <View style={styles.bottom}>
                        <Text style={styles.left}>Envío</Text>
                        <Text style={styles.right}>$ {price}</Text>
                    </View>
                </View>
            );
        }
        
        const styles = StyleSheet.create({
            imagenBrat: {
                backgroundColor: '#89CC04',
                height: 81.75,
                width: 100,
                marginRight: 10,
            },
            container: {
                backgroundColor: 'white',
                width: '100%',
                borderRadius: 8,
                padding: 16,
            },
            top: {
                flexDirection: 'column',
                width: '100%',
                alignItems: 'flex-start',
                marginBottom: 10,
            },
            info: {
                paddingTop: 5,
                justifyContent:'space-between',
            },
            infoContainer: {
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                backgroundColor: 'white',
            },
            amountPriceContainer: { 
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginTop: 12,
                paddingLeft: 124,
            },
            amount: {
                alignSelf: 'flex-end', 
            },
            dataProduct: {
                marginBottom: 4,
            },
            topPrice: {
                // fontWeight: 'bold',
                fontSize: 18,
                // fontWeight: 500,
                color: '#333333',
                textAlign: 'right',
                flex: 1,
            },
            bottom: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                borderTopWidth: 1,
                borderTopColor: '#00000040',
                paddingTop: 10,
                width: '100%',
            },
            left: {
                fontSize: 18,
                // fontWeight: 500,
                color: '#333333',
            },
            right: {
                fontSize: 18,
                // fontWeight: 500,
                color: '#333333',
            },
        });
        
        export default CartProductMobile;