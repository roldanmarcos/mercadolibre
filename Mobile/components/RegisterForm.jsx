import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import InputWithName from "./Inputs/InputWithName";
import CustomButton from "./CustomButton";
import BasicButton from "./BasicButton";
import service from "../service/Api";
import Toast from 'react-native-toast-message';
import { useRouter } from 'expo-router';

const RegisterForm = () => {

    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [image, setImage] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const register = async () => {
        if (!name || name.trim() === "") {
            Toast.show({
                type: "error",
                text1: "Por favor, ingresa un nombre válido.",
            });
            return;
        }
        
        if (!email || email.trim() === "") {
            Toast.show({
                type: "error",
                text1: "Por favor, ingresa un email válido.",
            });
            return;
        }

        if (!image || image.trim() === "") {
            Toast.show({
                type: "error",
                text1: "Por favor, ingresa una imagen válida.",
            });
            return;
        }

        if (!password || password.trim() === "") {
            Toast.show({
                type: "error",
                text1: "Por favor, ingresa una contraseña válida.",
            });
            return;
        }

        setError('');
        try {
            const result = await service.register(name, email, password, image);
            Toast.show({
                type: 'success',
                position: 'top',
                text1: 'Registro exitoso',
                visibilityTime: 3000,
                
            });
            router.push("/(tabs)/user")
        } catch (err) {
            setError('Credenciales inválidas, intenta nuevamente.');
            Toast.show({
                type: 'error',
                position: 'top',
                text1: 'Error en el registro',
                visibilityTime: 3000,
            });
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register</Text>
            <View style={styles.divider} />
            <InputWithName 
                title="Name" 
                example="Nombre y Apellido" 
                value={name} 
                onChangeText={(text) => setName(text)} 
            />
            <InputWithName 
                title="Email" 
                example="example123@gmail.com" 
                value={email} 
                onChangeText={(text) => setEmail(text)}
                autoCapitalize="none"
            />
            <InputWithName 
                title="Image" 
                example="www.mifoto.com/imagen.png" 
                value={image} 
                onChangeText={(text) => setImage(text)} 
            />
            <InputWithName 
                title="Password" 
                example="*****" 
                value={password} 
                secureTextEntry={true} 
                onChangeText={(text) => setPassword(text)} 
                autoCapitalize="none"
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <CustomButton title="Register" onPress={register} />
            <BasicButton title="Login" onPress={() => router.push("/(tabs)/user")} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 'auto',
        backgroundColor: "white",
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginHorizontal: 8,
        paddingHorizontal: 16,
        paddingVertical: 24,
        gap: 16,
    },
    title: {
        color: 'black',
        fontSize: 24,
    },
    divider: {
        height: 1,
        width: '100%',
        backgroundColor: '#00000040',
    },
    error: {
        color: 'red',
        marginBottom: 16,
        fontSize: 14,
    },
});

export default RegisterForm;