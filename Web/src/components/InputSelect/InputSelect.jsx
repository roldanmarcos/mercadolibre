import './InputSelect.css';
import chevronDown from '../../assets/icons/chevronDownIcon.svg';
import { useEffect, useState } from 'react';
import service from '../../service/Api';

const InputSelect = ({ value, onChange }) => {
    const [categories, setCategories] = useState([]);
    const [showOptions, setShowOptions] = useState(false);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await service.getCategories();
                setCategories(data);
            } catch (err) {
                console.error(err.message); // Maneja el error adecuadamente
            }
        };
        fetchCategories();
    }, []);

    const handleOptionClick = (option) => {
        onChange(option); // Propaga la opción seleccionada al padre
        setShowOptions(false); // Oculta las opciones al seleccionar
    };

    const toggleDropdown = () => {
        setShowOptions(!showOptions); // Alterna entre mostrar y ocultar las opciones
    };

    return (
        <div className="input-container">
            <button className="dropdown-button" onClick={toggleDropdown}>
                <img src={chevronDown} alt="Seleccionar" className="chevronDown" />
            </button>
            <input
                className="input-with-dropdown"
                id="category"
                value={value?.name || ''} // Muestra el nombre de la categoría seleccionada
                readOnly
                placeholder="Seleccionar"
            />
            {showOptions && (
                <ul className="options-list">
                    {categories.map((category) => (
                        <li 
                            key={category.id} 
                            onClick={() => handleOptionClick(category)} 
                            className="dropdown-item">
                            {category.name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default InputSelect;