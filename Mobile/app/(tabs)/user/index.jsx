import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, ActivityIndicator } from "react-native";
import Template from "../../../components/navigation/Template";
import UserMenu from "../../../components/UserMenu";
import { removeToken, getToken } from "../../../resources/Storage";
import CustomButton from "../../../components/CustomButton";
import { useRouter } from "expo-router";

export default function Person() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const token = await getToken();
            if (token) {
                setIsLoggedIn(true);
            } else {
                setIsLoggedIn(false);
                router.push("/(tabs)/user/login");
            }
            setIsCheckingAuth(false);
        };

        checkAuth();
    }, []);

    const handleLogout = async () => {
        await removeToken();
        setIsLoggedIn(false);
        router.push("/(tabs)/user/login");
    };

    if (isCheckingAuth) {
        return (
            <Template name="Person">
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#0000ff" />
                    <Text>Verificando autenticación...</Text>
                </View>
            </Template>
        );
    }

    return (
        <Template name="Person">
            <View style={styles.container}>
                {isLoggedIn ? (
                    <>
                        <UserMenu />
                        <View style={styles.spacer} />
                        <CustomButton title="Logout" onPress={handleLogout} />
                    </>
                ) : (
                    <Text>Vamos a loguearte</Text>
                )}
            </View>
        </Template>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginHorizontal: 8,
        marginBottom: 96,
    },
    spacer: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});