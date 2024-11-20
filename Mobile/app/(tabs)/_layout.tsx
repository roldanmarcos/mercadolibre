import React from 'react';
import { StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import HomeIcon from '../../assets/icons/homeIcon.svg';
import CategoriesIcon from '../../assets/icons/categoriesIcon.svg';
import SearchIcon from '../../assets/icons/searchIcon.svg';
import CartIcon from '../../assets/icons/cartIcon.svg';
import PersonIcon from '../../assets/icons/personIcon.svg';
import Toast from 'react-native-toast-message';
import {AuthProvider} from '../../hooks/AuthContext';

export default function TabLayout() {
  return (
    <>
    <AuthProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
          tabBarHideOnKeyboard: false,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            tabBarIcon: ({ focused }) => (
              <HomeIcon fill="black" opacity={focused ? 1 : 0.3} />
            ),
          }}
        />
        <Tabs.Screen
          name="categories"
          options={{
            tabBarIcon: ({ focused }) => (
              <CategoriesIcon fill="black" opacity={focused ? 1 : 0.3} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarIcon: ({ focused }) => (
              <SearchIcon fill="black" opacity={focused ? 1 : 0.3} />
            ),
          }}
        />
        <Tabs.Screen
          name="cart"
          options={{
            tabBarIcon: ({ focused }) => (
              <CartIcon fill="black" opacity={focused ? 1 : 0.3} />
            ),
          }}
        />
        <Tabs.Screen
          name="user"
          options={{
            tabBarIcon: ({ focused }) => (
              <PersonIcon fill="black" opacity={focused ? 1 : 0.3} />
            ),
          }}
        />
        <Tabs.Screen
          name="pruebas"
          options={{
            tabBarIcon: ({ focused }) => (
              <PersonIcon fill="black" opacity={focused ? 1 : 0.3} />
            ),
          }}
        />
      </Tabs>
      <Toast/>
      </AuthProvider>
      
      </>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 80,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 3,
    borderColor: 'white',
    paddingHorizontal: 12,
  },
});
