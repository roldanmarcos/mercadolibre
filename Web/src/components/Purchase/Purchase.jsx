import React, { useState } from 'react';
import CartPurchaseSummaryWithoutButtonShop from '../CartPurchaseSummaryWithoutButtonShop/CartPurchaseSummartyWithoutButtonShop';
import PaymentMethod from '../PaymentMethod/PaymentMethod';
import purchaseService from "../../service/Api"
import './Purchase.css';
import { useLocation } from 'react-router-dom'; 

const Purchase = () => {
    const location = useLocation();
    const { quantityProducts, quantityShipping, priceProduct, priceShipping } = location.state || {};


    const [loading, setLoading] = useState(false);  // Estado para mostrar si la compra está cargando
    const [error, setError] = useState(null);  // Estado para manejar errores
    const [success, setSuccess] = useState(false);  // Estado para manejar éxito de la compra

    const handlePurchase = async () => {
        setLoading(true);  // Indicamos que está en proceso de compra
        setError(null);  // Reseteamos el estado de error antes de intentar la compra

        try {
            const result = await purchaseService.purchaseCart();
            console.log('Compra realizada con éxito', result);
            setSuccess(true);  // Si la compra es exitosa, actualizamos el estado de éxito
        } catch (error) {
            console.error('Error en la compra:', error);
            setError('Hubo un error al procesar la compra. Intenta de nuevo.');  // Si hay un error, lo mostramos
        } finally {
            setLoading(false);  // Finalizamos el estado de carga
        }
    };

    return (
        <div className="Purchase">
            <PaymentMethod onPurchase={handlePurchase} /> 
            <CartPurchaseSummaryWithoutButtonShop 
                quantityProducts={quantityProducts} 
                quantityShipping={quantityShipping} 
                priceProduct={priceProduct} 
                priceShipping={priceShipping} 
            />

            {error && <div className="error-message">{error}</div>} {/* Mostramos un mensaje de error si existe */}
            {success && <div className="success-message">¡Compra realizada con éxito!</div>} {/* Mostramos un mensaje de éxito si la compra fue correcta */}
        </div>
    );
};

export default Purchase;
