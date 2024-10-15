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
        // Intentamos obtener al usuario al cargar el componente
        const fetchUser = async () => {
            try {
                const user = await service.getUser(); // Lógica para verificar si hay un usuario logueado
                setUserName(user.name); // Si el usuario está logueado, guardamos su nombre
            } catch (err) {
                setError(err.message); // Si no hay usuario o falla la llamada, capturamos el error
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
                    <>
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
                    </>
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