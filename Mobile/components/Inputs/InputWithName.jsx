import React from "react";
import { TextInput } from "react-native";
import { StyleSheet, Text, View } from "react-native";

const InputWithName = ({ title, example }) => {
    return (
        <View style={styles.conteiner}>
            <Text style={styles.title}>{title} </Text>
            <TextInput style={styles.input} placeholder={example}></TextInput>
        </View>
    );
}


const styles = StyleSheet.create({
    conteiner: {
        height: 59,
        width: '100%',
        marginBottom: 16,
    },
    title: {
        color: 'black',
        fontSize: 16,
    },
    input: {
        height: 32,
        borderWidth: 0,
        borderRadius: 2,
        elevation: 0.1,
        borderColor: 'transparent',
        paddingHorizontal: 10,
        marginTop: 8,
    },
});

export default InputWithName;