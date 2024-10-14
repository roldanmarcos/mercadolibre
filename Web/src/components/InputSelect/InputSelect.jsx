import './InputSelect.css' 
import chevronDown from '../../assets/icons/chevronDownIcon.svg'
import { useEffect, useState } from 'react';
import service from '../../service/Api';


const InputSelect = () => {
    const [categories,setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await service.getCategories();
                setCategories(data)
            } catch (err) {
                setError(err.message);
            }
        };
        fetchCategories();
    }, []);

    const [selectedOption, setSelectedOption] = useState('');
    const [showOptions, setShowOptions] = useState(false);
  
    const handleInputChange = (e) => {
      setSelectedOption(e.target.value);
    };
  
    const handleOptionClick = (option) => {
      setSelectedOption(option);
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
          value={selectedOption.name || ''}
          readOnly
          onChange={handleInputChange}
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