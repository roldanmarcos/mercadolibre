import React from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import LoginForm from "../../../components/LoginForm";

export default function LoginScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <LoginForm/>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E7E7E7',
        justifyContent: 'center',
        marginBottom: 80,
    },
});