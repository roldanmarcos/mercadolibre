import React from "react";
import { View, StyleSheet, TouchableOpacity, Image} from "react-native";
import homeIcon from '../assets/icons/homeIcon.svg';
import categoriesIcon from '../assets/icons/categoriesIcon.svg';
import searchIcon from '../assets/icons/searchIcon.svg';
import cartIcon from '../assets/icons/cartIcon.svg';
import personIcon from '../assets/icons/personIcon.svg';

const NavBar = () => {
    return (
        <View style={styles.container}>
             <TouchableOpacity style={styles.button} onPress={() => {}}>
                <Image 
                    source={homeIcon}
                />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => {}}>
                <Image 
                    source={categoriesIcon}
                />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => {}}>
                <Image 
                    source={searchIcon}
                />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => {}}>
                <Image 
                    source={cartIcon}
                />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => {}}>
                <Image 
                    source={personIcon}
                />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      height: 80,
      backgroundColor: 'white',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 32,
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      elevation: 3,
    },
    button: {
        height: 24,
        width: 24,
    },
});

export default NavBar;