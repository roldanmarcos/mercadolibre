import React from "react";
import Template from "../../components/navigation/Template"
import Product from "../../components/ProductPage/Product"
import Purchase from "../../components/Purchase";
import CartWithProducts from "../../components/CartWithProductsOJO";
import Amount from "../../components/Amount";
import CartProductMobile from "../../components/Product/CartProductMobile";
import Login from "../../components/LoginForm"

export default function Pruebas() {
    return (
        <Template name="pruebas">
                <CartProductMobile/>      
        </Template>
    );
}