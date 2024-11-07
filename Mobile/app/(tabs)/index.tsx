import {StyleSheet, ScrollView, View} from 'react-native';
import NavBar from '../../components/NavBar';
import CustomButton from '../../components/CustomButton';
import CustomCategory from '../../components/CustomCategory';
import LoginForm from '../../components/LoginForm';
import RegisterForm from '../../components/RegisterForm';
import UserMenu from '../../components/UserMenu';
import InputSearch from '../../components/Inputs/InputSearch';
import CartProductMobile from '../../components/Product/CartProductMobile';
import Amount from '../../components/Amount';
import Template from '../../components/navigation/Template'
import ProductMobile from '../../components/Product/ProductMobile';
import fraganceIcon from '../../assets/icons/fraganceIcon.svg';
import sunglasses from '../../assets/icons/cartIcon.svg';
import FavButton from '../../components/FavButton';

export default function HomeScreen() {
  return (
    <Template name="xd">
      <View style={styles.general}>
        <ScrollView contentContainerStyle={styles.container}>
          <FavButton/>
          <CartProductMobile name= "river"  price= '912' priceProduct= '18' image= {sunglasses} owner= 'gallardo' stock= '3' quantity= '4' productId= '31'/>
          <CustomButton title="holisboton"/>
          <Amount/>
          <ProductMobile />
          <CustomCategory title="categoria" image={fraganceIcon}/> 
          <LoginForm/>
          <RegisterForm/>
          <UserMenu/>
          <InputSearch/>
        </ScrollView>
        <NavBar/>
      </View>
    </Template>
  );
}

const styles = StyleSheet.create({
  general: {
    backgroundColor: "#E7E7E7",
    flex: 1,
  },
  container: {
    paddingBottom: 80,
  },
});