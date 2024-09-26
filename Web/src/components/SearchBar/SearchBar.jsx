// src/components/SearchBar/SearchBar.jsx
import React, { useState } from 'react';
import './SearchBar.css'; // Importa el CSS para estilos
import searchIcon from '../../assets/icons/search-icon.svg';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSearch = () => {
        onSearch(query); // Llama a la función de búsqueda con el texto ingresado
        setQuery(''); // Limpia el campo de búsqueda
    };

    return (
        <div className="SearchBar">
            <input 
                type="text" 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                placeholder="Buscar productos, marcas y más..."
            />
            <button onClick={handleSearch} aria-label="Buscar">
                <img src={searchIcon} alt="Buscar" className="search-icon" />
            </button>
        </div>
    );
};

export default SearchBar;
