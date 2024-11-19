import React, { useEffect, useState } from "react";
import Template from "../../components/navigation/Template"
import { useAuthContext } from "../../hooks/AuthContext";
import { View, Text } from "react-native";

export default function Pruebas() {
    const {user}= useAuthContext()
    const [name, setName] = useState('')

    useEffect(() => {
        if (user) {
            setName(user.name)
        } else {
            setName('inicia sesion')
        }
    }, [user])
    

    return (
        <Template name="pruebas">
            <View> 
                <Text> {name} </Text>
            </View>
        </Template>
    );
}

