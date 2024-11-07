import React from "react";
import { StyleSheet, Text, View } from "react-native";
import InputWithName from "./Inputs/InputWithName";
import CustomButton from "./CustomButton";
import BasicButton from "./BasicButton";

const RegisterForm = () => {
    return (
        <View style={styles.conteiner}>
            <Text style={styles.title}>Register</Text>
            <View style={styles.divider} />
            <InputWithName title="Name" example="Nombre y Apellido"/>
            <InputWithName title="Email" example="example123@gmail.com"/>
            <InputWithName title="Image" example="www.mifoto.com/imagen.png"/>
            <InputWithName title="Password" example="*****"/>
            <CustomButton title="Register"/>
            <BasicButton title="Login"/>
        </View>
    );
}


const styles = StyleSheet.create({
    conteiner: {
        height: 'auto',
        backgroundColor: "white",
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginHorizontal: 8,
        paddingHorizontal: 16,
        paddingVertical: 24,
    },
    title: {
        color: 'black',
        fontSize: 24,
    },
    divider: {
        height: 1,
        width: '100%',
        backgroundColor: '#00000040',
        marginVertical: 16,
    },
});

export default RegisterForm;