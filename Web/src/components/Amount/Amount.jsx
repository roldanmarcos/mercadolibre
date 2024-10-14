import React from 'react';
import './Amount.css';

const Amount = ({ amount, setAmount, max }) => {
    const increaseAmount = () => {
        if (amount < max) {
            setAmount(amount + 1);
        }
    };

    const decreaseAmount = () => {
        if (amount > 1) {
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