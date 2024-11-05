import {StyleSheet, ScrollView, View} from 'react-native';
import NavBar from '../../components/NavBar';
import CustomButton from '../../components/CustomButton';
import CustomCategory from '../../components/CustomCategory';
import fraganceIcon from '../../assets/icons/fraganceIcon.svg';
import LoginForm from '../../components/LoginForm';
import RegisterForm from '../../components/RegisterForm';
import UserMenu from '../../components/UserMenu';
import InputSearch from '../../components/InputSearch';
import ProductMobile from '../../components/ProductMobile';
import Amount from '../../components/Amount';

export default function HomeScreen() {
  return (
    <View style={styles.general}>
      <ScrollView contentContainerStyle={styles.conteiner}>
        <CustomButton title="holisboton"/>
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
