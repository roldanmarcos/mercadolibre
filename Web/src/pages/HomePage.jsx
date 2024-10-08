import PurchaseSummary from '../components/PurchaseSummary/PurchaseSummary';
import ShoppingCart from '../components/ShoppingCart/ShoppingCart';
import PageTemplate from './PageTemplate'
import React from "react";

const HomePage = () => {
    return (
        <PageTemplate>
            <ShoppingCart/> 
        </PageTemplate>
    );
};

export default HomePage;