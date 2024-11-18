import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import InputWithName from "./Inputs/InputWithName";
import CustomButton from "./CustomButton";
import BasicButton from "./BasicButton";
import service from "../service/Api";
import Toast from 'react-native-toast-message';
import Vision from "../assets/icons/vision.svg";
import NoVision from "../assets/icons/noVision.svg";
import { useRouter } from 'expo-router';

const LoginForm = () => {

    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const login = async () => {
        try {
            const result = await service.login(email, password);
            Toast.show({
                type: 'success',
                text1: 'Inicio de sesión exitoso',
                text2: 'Iniciaste sesión correctamente',
                
            });
            router.push("/(tabs)/home")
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
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <View style={styles.divider} />
            <InputWithName 
                title="Email" 
                example="example123@gmail.com"
                value={email}
                onChangeText={(text) => setEmail(text)}
                autoCapitalize="none"
            />
            <View style={styles.passwordContainer}>
                <InputWithName 
                    title="Password" 
                    example="*****"
                    value={password}
                    secureTextEntry={!showPassword}
                    onChangeText={(text) => setPassword(text)} 
                    autoCapitalize="none"
                />
                <TouchableOpacity style={styles.icon} onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? <NoVision /> : <Vision />}
                </TouchableOpacity>
            </View>
            <CustomButton title="Login" onPress={login} />
            <BasicButton title="Register"  onPress={() => router.push("/(tabs)/user/register")}/>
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
    passwordContainer: {
        position: 'relative',
        width: '100%',
    },
    icon: {
        position: 'absolute',
        right: 10,
        top: 39,
    },
});

export default LoginForm;