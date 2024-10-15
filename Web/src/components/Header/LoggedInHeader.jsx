import './LoggedInHeader.css';
import logo from '../../assets/images/logo.svg';
import SearchBar from '../SearchBar/SearchBar';
import BasicButton from '../Button/BasicButton';
import cartIcon from '../../assets/icons/cart-icon.svg';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import service from '../../service/Api'

const LoggedInHeader = () => {
    const [userName, setUserName] = useState('')
    const [error, setError] = useState(null);


    const handleSearch = (query) => {
        console.log("Buscar:", query); // Aquí puedes manejar la búsqueda
    };

    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const user = await service.getUser();
                setUserName(user.name);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchUser();
    }, []); 

    return (
        <header className="LoggedInHeader">
            <Link to="/">
                <img src={logo} alt="Logo" />
            </Link>
            <SearchBar onSearch={handleSearch} />
            <div className="button-group">
                <Link to="/categories">
                    <BasicButton text="Categorías" />
                </Link>
                <div className="vertical-line"></div>
                <Link to="/user">
                    <BasicButton text={userName || 'Usuario'}/>
                </Link>
                <div className="cart-button">
                    <Link to="/cart">
                    <button onClick={handleSearch} aria-label="Carrito">
                        <img src={cartIcon} alt="Carrito" className="cart-icon" />
                    </button>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default LoggedInHeader;