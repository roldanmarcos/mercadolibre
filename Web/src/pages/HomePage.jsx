import PurchaseSummary from '../components/PurchaseSummary/PurchaseSummary';
import ShoppingCart from '../components/ShoppingCart/ShoppingCart';
import CartEmpty from '../components/CartEmpty/CartEmpty';
import PageTemplate from './PageTemplate'
import CartEmptyPage from './CartEmptyPage'
import React from "react";
import CartProductSummary from '../components/CartProductSummary/CartProductSummary';
import CartProduct from '../components/CartProduct/CartProduct';

const HomePage = () => {
    return (
        <PageTemplate>
            <CartProductSummary/> 
        </PageTemplate>
    );
};

export default HomePage;