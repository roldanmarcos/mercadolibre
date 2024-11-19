import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, ActivityIndicator } from "react-native";
import Template from "../../../components/navigation/Template";
import UserMenu from "../../../components/UserMenu";
import { removeToken, getToken } from "../../../resources/Storage";
import CustomButton from "../../../components/CustomButton";
import { useRouter } from "expo-router";
import { useAuthContext } from "../../../hooks/AuthContext";
import LoginForm from "../../../components/LoginForm";

export default function Person() {
    const router = useRouter();
    const {user, handleLogout} = useAuthContext()

    return (
        
            <View style={styles.container}>
                {user ? (
                    <Template name={user.name}>
                        <UserMenu />
                        <View style={styles.spacer} />
                        <CustomButton title="Logout" onPress={handleLogout} />
                    </Template>
                ) : (
                    <View style={styles.login}>
                        <LoginForm/>
                    </View>
                )}
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginHorizontal: 0,
        backgroundColor: '#E7E7E7',
        paddingBottom: 96,
    },
    spacer: {
        flex:1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    login: {
        flex: 1,
        justifyContent: "center",
    }
});