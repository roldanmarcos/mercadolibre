import React from "react";
import Template from "../../components/navigation/Template"
import Product from "../../components/ProductPage/Product"
import RegisterForm from "../../components/RegisterForm";
import LoginForm from "../../components/LoginForm";
import { ScrollView } from "react-native";

export default function Pruebas() {
    return (
        <Template name="pruebas">
            <ScrollView style={{marginBottom:80}}>
                <RegisterForm />
                <LoginForm />
            </ScrollView>
        </Template>
    );
}