import React, { useState, useEffect } from "react";
import api from '../../service/Api';
import Product from '../../components/ProductPage/Product';
import TemplateWithBack from "../../components/navigation/TemplateWithBack";
import { useLocalSearchParams } from "expo-router";

export default function ProductScreen() {
    const [product, setProduct] = useState(null);
    const { productId } = useLocalSearchParams(); 

    const getProduct = async () => {
        try {
            const response = await api.getProductByID(productId);
            console.log(response);
            setProduct(response);
        } catch (error) {
            console.error("Error getting product:", error);
        } 
    };

    useEffect(() => {
        getProduct();
    }, [productId]);

    return (
        product && 
        <TemplateWithBack name={product.title}>
            <Product product={product} /> 
        </TemplateWithBack>
    );
};