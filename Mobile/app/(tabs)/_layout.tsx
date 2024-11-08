import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { Tabs }       from 'expo-router';
import HomeIcon       from '../../assets/icons/homeIcon.svg';
import CategoriesIcon from '../../assets/icons/categoriesIcon.svg';
import SearchIcon     from '../../assets/icons/searchIcon.svg';
import CartIcon       from '../../assets/icons/cartIcon.svg';
import PersonIcon     from '../../assets/icons/personIcon.svg';



export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarHideOnKeyboard: false,
      }}
    >
      <Tabs.Screen name="home" options={{ tabBarIcon: () => <HomeIcon fill="blue"/> }} />
      <Tabs.Screen name="categories" options={{ tabBarIcon: () => <CategoriesIcon fill="blue"/>}} />
      <Tabs.Screen name="search" options={{ tabBarIcon: () => <SearchIcon fill="blue"/> }} />
      <Tabs.Screen name="cart" options={{ tabBarIcon: () => <CartIcon fill="blue"/> }} />
      <Tabs.Screen name="person" options={{ tabBarIcon: () => <PersonIcon fill="blue"/> }} />
      <Tabs.Screen name="pruebas" options={{ tabBarIcon: () => <PersonIcon fill="blue"/> }} />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  tabBar: {
    height: 80,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 3,
  },
  icon: {
    width: 24,
    height: 24,
  },
});
