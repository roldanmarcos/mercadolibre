import PurchaseSummary from '../components/PurchaseSummary/PurchaseSummary';
import PageTemplate from './PageTemplate'
import React from "react";

const HomePage = () => {
    return (
        <PageTemplate>
            <PurchaseSummary/>
        </PageTemplate>
    );
};

export default HomePage;