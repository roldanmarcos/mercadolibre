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
        <Template name="Person">
            <View style={styles.container}>
                {user ? (
                    <>
                        <UserMenu />
                        <View style={styles.spacer} />
                        <CustomButton title="Logout" onPress={handleLogout} />
                    </>
                ) : (
                    <LoginForm/>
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