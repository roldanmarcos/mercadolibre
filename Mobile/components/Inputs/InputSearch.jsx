import React from "react";
import { Image, StyleSheet, TextInput, TouchableHighlight, View } from "react-native";
import searchIcon from "../../assets/icons/search-icon.svg"

const InputSearch = () => {
    return (
        <View style={styles.container}>
            <TextInput style={styles.input} placeholder="Buscar productos, marcas y más..."></TextInput>
            <TouchableHighlight  style={styles.button}>
                <Image source={searchIcon}/>
            </TouchableHighlight >
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        justifyContent: 'center',
    },
    input: {
        height: 40,
        backgroundColor: 'white',
        borderColor: 'transparent',
        borderWidth: 0,
        borderRadius: 2,
        paddingLeft: 10,
        marginHorizontal: 8,
        fontSize: 16,
    },
    button: {
        position: 'absolute',
        height: 24,
        width: 34,
        borderLeftColor: '#00000099',
        borderLeftWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 10,
        right: 16,
        marginHorizontal: 7,
    },
});

export default InputSearch;