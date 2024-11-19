import React from "react";
import Template from "../../components/navigation/Template"
import Product from "../../components/ProductPage/Product"
import Purchase from "../../components/Purchase";
import CartWithProducts from "../../components/CartWithProductsOJO";
import Amount from "../../components/Amount";
import CartProductMobile from "../../components/Product/CartProductMobile";
import Login from "../../components/LoginForm"
import LoginForm from "../../components/LoginForm";
import CartEmptyPage from "../../components/CartEmptyPage";

export default function Pruebas() {


    return (
        <Template name="pruebas">
            <Amount amount={5} setAmount={1} max={10}  />
        </Template>
    );
}