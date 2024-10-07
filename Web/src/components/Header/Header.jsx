import './Header.css';
import logo from '../../assets/images/logo.svg';
import SearchBar from '../SearchBar/SearchBar';
import BasicButton from '../Button/BasicButton';

const Header = () => {
    const handleSearch = (query) => {
        console.log("Buscar:", query); // Aquí puedes manejar la búsqueda
    };
    return (
        <header className="Header">
            <img src={logo} alt="Logo" />
            <SearchBar onSearch={handleSearch} />
            <div className="button-group">
                <BasicButton text="Categorías" />
                <div className="vertical-line"></div>
                <BasicButton text="Creá tu cuenta" />
                <BasicButton text="Ingresá" />
            </div>
        </header>
    );
};

export default Header;