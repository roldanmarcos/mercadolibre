import './Amount.css';

const Amount = () => {
    return (
        <div className="Amount">
            <button class="decrease">-</button>
            <p class="number">0</p>
            <button class="increase">+</button>
        </div>
    );
};

export default Amount;