import React, { useState } from 'react';
import './UserNav.css';

const UserNav = () => {
    const [selectedButton, setSelectedButton] = useState(null);

    const handleButtonClick = (buttonName) => {
        setSelectedButton(buttonName);
    };

    return (
        <div className="UserNav">
            <button
                className={selectedButton === 'Liked' ? 'selected' : ''}
                onClick={() => handleButtonClick('Liked')}
            >
                Liked
            </button>
            <button
                className={selectedButton === 'Sales' ? 'selected' : ''}
                onClick={() => handleButtonClick('Sales')}
            >
                Sales
            </button>
            <button
                className={selectedButton === 'Purchases' ? 'selected' : ''}
                onClick={() => handleButtonClick('Purchases')}
            >
                Purchases
            </button>
            <button
                className={selectedButton === 'My Products' ? 'selected' : ''}
                onClick={() => handleButtonClick('My Products')}
            >
                My Products
            </button>
        </div>
    );
};

export default UserNav;