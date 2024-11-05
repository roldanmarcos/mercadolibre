import React from 'react';
import { View, Text, StyleSheet} from 'react-native-web';
import DataProduct from './Product/DataProduct';
import Amount from './Amount';
import BasicButton from './BasicButton';


// const CartProductMobile = ({ name, price, priceProduct, image, owner, stock, onAmountChange, quantity, onDelete, productId}) => {
    const CartProductMobile = ({ name, price, priceProduct, image, owner, stock, quantity, productId}) => {
    //   const [amount, setAmount] = useState(quantity || 1);
   // localStorage.setItem('amount', amount)
   // const totalPrice = priceProduct * amount;

  //  useEffect(() => {
   //     onAmountChange(amount);
   // }, [amount, onAmountChange]);

    return (
        <View style= {styles.container}>
            <View  style= {styles.top}>
                <View style= {styles.imagenBrat}> 
                </View>
                <View style={styles.infoContainer}>
                    <DataProduct name={name} owner={owner} style={styles.dataProduct} />
                    <BasicButton title= 'Eliminar'/>
                    <Amount style={styles.amount} /> 
                </View>
               <Text style={styles.topPrice}>$ {price}</Text>
                </View>
                <View  style= {styles.bottom}>
                <Text  style= {styles.left}>Envío</Text>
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
            marginRight: 16, 
        },
        
        container: {
            backgroundColor: '#FFFFFF',
            width: '100%',
            borderRadius: 8,
            padding: 16,
            boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)',
        },
        top: {
            flexDirection: 'row',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
        },
        infoContainer: {
            flex: 1, 
            flexDirection: 'column', 
            alignItems: 'flex-start', 
            justifyContent: 'center', 
        },
        dataProduct: {
            marginBottom: 4, // Espacio entre DataProduct y el botón
        },
        topPrice: {
            fontWeight: 'bold',
            fontSize: 18,
            lineHeight: 18,
            alignSelf: 'flex-end',
        },
        bottom: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderTopWidth: 1,
            borderTopColor: '#EEEEEE',
            paddingTop: 10,
            width: '100%',
        },
        left: {
            fontSize: 16,
            color: '#000000',
        },
        right: {
            fontSize: 16,
            fontWeight: 'bold',
            color: '#333333',
        }
    });
    
    export default CartProductMobile;