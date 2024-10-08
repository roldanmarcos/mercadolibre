import PurchaseSummary from '../components/PurchaseSummary/PurchaseSummary';
import ShoppingCart from '../components/ShoppingCart/ShoppingCart';
import CartEmpty from '../components/CartEmpty/CartEmpty';
import PageTemplate from './PageTemplate'
import CartEmptyPage from './CartEmptyPage'
import React from "react";

const HomePage = () => {
    return (
        <PageTemplate>
            <CartEmptyPage/> 
        </PageTemplate>
    );
};

export default HomePage;