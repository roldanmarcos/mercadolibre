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
    const owner = {
        name: "Sophie Jonson"
    };

    const shipping = {
        price: 2

    }
    const product = {
        title: "Green And Black Thong",
        owner: owner,
        price: 100,
        shipping: shipping,
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum at explicabo eligendi cumque porro amet, libero nesciunt! Iusto consequatur veniam corrupti. Animi deserunt cum reiciendis quae laudantium impedit placeat molestias?"
    };

    return (
        <Template name="pruebas">
                <CartEmptyPage/>      
        </Template>
    );
}