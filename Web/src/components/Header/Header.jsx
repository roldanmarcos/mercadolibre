import './Header.css';
import logo from '../../assets/images/logo.svg';
import SearchBar from '../SearchBar/SearchBar';

const Header = () => {
    const handleSearch = (query) => {
        console.log("Buscar:", query); // Aquí puedes manejar la búsqueda
    };
    return (
        <header className="Header">
            <img src={logo} alt="Logo" />
            <SearchBar onSearch={handleSearch} />
        </header>
    );
};

export default Header;