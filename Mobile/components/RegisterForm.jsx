import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput} from "react-native";
import InputWithName from "./Inputs/InputWithName";
import CustomButton from "./CustomButton";
import BasicButton from "./BasicButton";
import service from "../service/Api";
import Toast from 'react-native-toast-message';

const RegisterForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [image, setImage] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const register = async () => {
        setError('');
        try {
            const result = await service.register(name, email, password, image);
            console.log("Registro exitoso: ", result);
            Toast.show({
                type: 'success',
                text1: 'Registro exitoso',
                text2: 'Te has registrado correctamente',
            });
        } catch (err) {
            console.log("Error en el registro: ", err);
            setError('Credenciales inválidas, intenta nuevamente.');
            Toast.show({
                type: 'error',
                text1: 'Error de registro',
                text2: 'Hubo un problema al registrar, intenta nuevamente.',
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
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <CustomButton title="Register" onPress={register} />
            <BasicButton title="Login" onPress={() => console.log("Navigating to Login...")} />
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
    error: {
        color: 'red',
        marginBottom: 16,
        fontSize: 14,
    },
});

export default RegisterForm;