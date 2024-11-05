import {StyleSheet, ScrollView, View} from 'react-native';
import NavBar from '../../components/NavBar';
import CustomButton from '../../components/CustomButton';
import CustomCategory from '../../components/CustomCategory';
import LoginForm from '../../components/LoginForm';
import RegisterForm from '../../components/RegisterForm';
import UserMenu from '../../components/UserMenu';
import InputSearch from '../../components/InputSearch';
import CartProductMobile from '../../components/CartProductMobile';
// import sunglasses from '../../assets/icons/cartIcon.svg';
import Amount from '../../components/Amount';
import Template from '../../components/navigation/Template'
import ProductMobile from '../../components/Product/ProductMobile';

export default function HomeScreen() {
  return (
    <Template name="xd">
      <View style={styles.general}>
        <ScrollView contentContainerStyle={styles.container}>
          <CustomButton title="holisboton" />
          <Amount />
          <LoginForm />
          <RegisterForm />
          <UserMenu />
          <InputSearch />
        </ScrollView>
        <NavBar />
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