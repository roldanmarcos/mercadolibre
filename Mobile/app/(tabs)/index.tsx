import {StyleSheet, ScrollView, View} from 'react-native';
import NavBar from '../../components/NavBar';
import CustomButton from '../../components/CustomButton';
import CustomCategory from '../../components/CustomCategory';
// import fraganceIcon from '../../assets/icons/fraganceIcon.svg';
import LoginForm from '../../components/LoginForm';
import RegisterForm from '../../components/RegisterForm';
import UserMenu from '../../components/UserMenu';
import InputSearch from '../../components/InputSearch';
import CartProductMobile from '../../components/CartProductMobile';
import sunglasses from '../../assets/icons/cartIcon.svg';
import Amount from '../../components/Amount';
import ProductMobile from '../../components/Product/ProductMobile';

export default function HomeScreen() {
  return (
    <View style={styles.general}>
      <ScrollView contentContainerStyle={styles.conteiner}>
        <CartProductMobile name= "river"  price= '912' priceProduct= '18' image= {sunglasses} owner= 'gallardo' stock= '3' quantity= '4' productId= '31'/>
        <CustomButton title="holisboton"/>
        {/* <ProductMobile name="Green and Black Glasses" owner="Emily Johnson"/> */}
        {/* <CustomCategory title="categoria" image={fraganceIcon}/> */}
        <Amount/>
        <ProductMobile name="Green and Black Glasses" owner="Emily Johnson"/>
        <CustomCategory title="categoria" image={fraganceIcon}/>
        <LoginForm/>
        <RegisterForm/>
        <UserMenu/>
        <InputSearch/>
        
      </ScrollView>
      <NavBar/>
    </View>
  );
}

const styles = StyleSheet.create({
  general: {
    backgroundColor: "#E7E7E7",
    flex:1,
  },
  conteiner: {
    paddingBottom: 80,
  }
});
