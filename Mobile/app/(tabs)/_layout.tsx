import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { Tabs }       from 'expo-router';
import homeIcon       from '../../assets/icons/homeIcon.svg';
import categoriesIcon from '../../assets/icons/categoriesIcon.svg';
import searchIcon     from '../../assets/icons/searchIcon.svg';
import cartIcon       from '../../assets/icons/cartIcon.svg';
import personIcon     from '../../assets/icons/personIcon.svg';


const renderIcon = (source) => ({ focused }) => (
  <Image
  source={source}
  style={[
    styles.icon,
    { tintColor: focused ? 'black' : 'gray', opacity: 1 }, 
  ]}
  />
);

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
      <Tabs.Screen name="home" options={{ tabBarIcon: renderIcon(homeIcon) }} />
      <Tabs.Screen name="categories" options={{ tabBarIcon: renderIcon(categoriesIcon) }} />
      <Tabs.Screen name="search" options={{ tabBarIcon: renderIcon(searchIcon) }} />
      <Tabs.Screen name="cart" options={{ tabBarIcon: renderIcon(cartIcon) }} />
      <Tabs.Screen name="person" options={{ tabBarIcon: renderIcon(personIcon) }} />
      <Tabs.Screen name="pruebas" options={{ tabBarIcon: renderIcon(personIcon) }} />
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
