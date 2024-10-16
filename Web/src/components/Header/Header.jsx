import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import service from '../../service/Api';
import SearchBar from '../SearchBar/SearchBar'; // Ajusta según tu estructura
import BasicButton from '../Button/BasicButton'
import logo from '../../assets/images/logo.svg';
import cartIcon from '../../assets/icons/cart-icon.svg';

const Header = () => {
    const [userName, setUserName] = useState(null); // Mantenemos el estado del usuario
    const [error, setError] = useState(null); // Manejamos errores si es necesario

    const handleSearch = (query) => {
        console.log("Buscar:", query); // Aquí puedes manejar la búsqueda
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                // Intentamos obtener al usuario
                const user = await service.getUser(); 
                setUserName(user.name); // Si está logueado, guardamos el nombre del usuario
            } catch (err) {
                // Si hay un error (como 401), simplemente dejamos el userName en null
                if (err.response && err.response.status !== 401) {
                    // Mostramos el error solo si no es de autenticación
                    setError(err.message);
                }
            }
        };

        fetchUser();
    }, []);

    return (
        <header className="Header">
            <Link to="/">
                <img src={logo} alt="Logo" />
            </Link>
            <SearchBar onSearch={handleSearch} />
            <div className="button-group">
                <Link to="/categories">
                    <BasicButton text="Categorías" />
                </Link>
                <div className="vertical-line"></div>

                {userName ? (
                    // Si el usuario está logueado, mostramos el nombre y el carrito
                    <div>
                        <Link to="/user">
                            <BasicButton text={userName} />
                        </Link>
                        <div className="cart-button">
                            <Link to="/cart">
                                <button aria-label="Carrito">
                                    <img src={cartIcon} alt="Carrito" className="cart-icon" />
                                </button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    // Si no está logueado, mostramos los botones de "Crear cuenta" e "Ingresá"
                    <>
                        <Link to="/register">
                            <BasicButton text="Creá tu cuenta" />
                        </Link>
                        <Link to="/login">
                            <BasicButton text="Ingresá" />
                        </Link>
                    </>
                )}
            </div>
            {error && <p className="error">Error: {error}</p>}
        </header>
    );
};

export default Header;