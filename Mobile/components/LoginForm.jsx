import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import InputWithName from "./Inputs/InputWithName";
import CustomButton from "./CustomButton";
import BasicButton from "./BasicButton";
import service from "../service/Api";
import Toast from 'react-native-toast-message';

const LoginForm = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const login =  async () => {
        try {
            const result = await service.login(email, password);
            Toast.show({
                type: 'success',
                text1: 'Inicio de sesión exitoso',
                text2: 'Iniciaste sesión correctamente',
            });
        } catch (err) {
            setError('Credenciales inválidas, intenta nuevamente.');
            Toast.show({
                type: 'error',
                text1: 'Error de Inicio de sesión',
                text2: 'Hubo un problema al iniciar sesión, intenta nuevamente.',
            });
        }
    }

    return (
        <View style={styles.conteiner}>
            <Text style={styles.title}>Login</Text>
            <View style={styles.divider} />
            <InputWithName 
                title="Email" 
                example="example123@gmail.com"
                value={email}
                onChangeText={(text) => setEmail(text)}
                autoCapitalize="none"
            />
            <InputWithName 
                title="Password" 
                example="*****"
                value={password}
                secureTextEntry={true} 
                onChangeText={(text) => setPassword(text)} 
                autoCapitalize="none"
            />
            <CustomButton title="Login" onPress={login}/>
            <BasicButton title="Register"/>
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

export default LoginForm;