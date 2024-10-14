import React, { useState } from 'react';
import './Amount.css';

const Amount = () => {
    const [amount, setAmount] = useState(0);

    const increaseAmount = () => {
        setAmount(amount + 1);
    };

    const decreaseAmount = () => {
        if (amount > 0) {
            setAmount(amount - 1);
        }
    };

    return (
        <div className="Amount">
            <button className="decrease" onClick={decreaseAmount}>-</button>
            <p className="number">{amount}</p>
            <button className="increase" onClick={increaseAmount}>+</button>
        </div>
    );
};

export default Amount;
