import './Header.css';
import logo from '../../assets/images/logo.svg';
import SearchBar from '../SearchBar/SearchBar';
import BasicButton from '../Button/BasicButton';
import { Link } from 'react-router-dom';

const Header = () => {
    const handleSearch = (query) => {
        console.log("Buscar:", query); // Aquí puedes manejar la búsqueda
    };
    return (
        <header className="Header">
            <Link to="/">
                <img src={logo} alt="Logo" />
            </Link>
            <SearchBar onSearch={handleSearch} />
            <div className="button-group">
                <Link to = "/categories">
                     <BasicButton text="Categorías" />
                </Link>
                <div className="vertical-line"></div>
                <Link to="/register">
                    <BasicButton text="Creá tu cuenta" />
                </Link>
                <Link to="/login">
                    <BasicButton text="Ingresá" />
                </Link>
            </div>
        </header>
    );
};

export default Header;