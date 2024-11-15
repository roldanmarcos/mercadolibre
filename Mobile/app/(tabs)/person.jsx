import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text } from "react-native";
import Template from "../../components/navigation/Template";
import UserMenu from "../../components/UserMenu";
import { removeToken, getToken } from '../../resources/Storage';
import CustomButton from "../../components/CustomButton";
import LoginForm from "../../components/LoginForm";

export default function Person() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            const token = await getToken();
            if (token) {
                setIsLoggedIn(true);
            } else {
                setIsLoggedIn(false);
            }
        };

        checkAuth();
    }, []);

    const handleLogout = async () => {
        await removeToken();
        setIsLoggedIn(false);
    };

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
                    <LoginForm />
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
});