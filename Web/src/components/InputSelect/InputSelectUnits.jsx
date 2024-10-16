import './InputSelectUnits.css';
import chevronDown from '../../assets/icons/chevronDownIcon.svg'
import { useState } from 'react';

const InputSelectUnits = ({ quantity, onChange }) => {
    const [showOptions, setShowOptions] = useState(false);
    const [selectedQuantity, setSelectedQuantity] = useState(quantity || 1); // Valor predeterminado

    // Rango de cantidades disponibles
    const quantities = Array.from({ length: 10 }, (_, i) => i + 1); // Del 1 al 10

    const handleOptionClick = (quantity) => {
        setSelectedQuantity(quantity);
        onChange(quantity); // Notifica el cambio de cantidad
        setShowOptions(false); // Oculta las opciones al seleccionar
    };

    const toggleDropdown = () => {
        setShowOptions(!showOptions); // Alterna entre mostrar y ocultar las opciones
    };

    return (
        <div className="InputSelectUnits">
            <span>{selectedQuantity} unidades</span>
            <button className="dropdown-button" onClick={toggleDropdown}>
                <img src={chevronDown} alt="Seleccionar" className="chevronDown" />
            </button>
            {showOptions && (
                <ul className="options-list">
                    {quantities.map((quantity) => (
                        <li 
                            key={quantity} 
                            onClick={() => handleOptionClick(quantity)} 
                            className="dropdown-item">
                            {quantity}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default InputSelectUnits;
