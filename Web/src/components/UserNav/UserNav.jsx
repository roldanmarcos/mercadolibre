
import './UserNav.css';
import { useEffect, useState } from 'react';
import service from '../../service/Api'
import Product from '../Product/Product';

const UserNav = () => {
    // Usamos un solo estado para manejar los datos del usuario
    const [userData, setUserData] = useState({
        likedProducts: [],
        salesHistory: [],
        purchaseHistory: [],
        products: []
    });
    const [selectedButton, setSelectedButton] = useState(null);
    const [error, setError] = useState('');

    const handleButtonClick = (buttonName) => setSelectedButton(buttonName);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const user = await service.getUser();
                setUserData({
                    likedProducts: user.likedProducts,
                    salesHistory: user.salesHistory,
                    purchaseHistory: user.purchaseHistory,
                    products: user.products
                });
            } catch (err) {
                setError(err.message);
            }
        };

        fetchUser();
    }, []);

    // Función auxiliar para obtener la lista de productos según el botón seleccionado
    const getProductList = () => {
        switch (selectedButton) {
            case 'Liked':
                return userData.likedProducts;
            case 'Sales':
                return userData.salesHistory.map(sale => sale.product); // Mapeamos las ventas para obtener productos
            case 'Purchases':
                // Mapeamos las compras y obtenemos el producto de cada item
                return userData.purchaseHistory.flatMap(purchase => 
                    purchase.items.map(item => item.product)
                );
            case 'My Products':
                return userData.products;
            default:
                return [];
        }
    };

    // Renderizamos la lista de productos
    const renderProducts = () => {
        const productList = getProductList();
        return (
            productList.length > 0 ? (
                productList.map(product => (
                    <Product
                        key={product.id}
                        image={product.images[0]}
                        name={product.title}
                        owner={product.owner.name}
                        price={product.price.toFixed(2)}
                    />
                ))
            ) : (
                <p>No hay productos disponibles.</p>
            ))
    };

    return (
        <div className="UserNav">
            <div className="button-group">
                <button
                    className={selectedButton === 'Liked' ? 'selected' : ''}
                    onClick={() => handleButtonClick('Liked')}
                >
                    Liked
                </button>
                <button
                    className={selectedButton === 'Sales' ? 'selected' : ''}
                    onClick={() => handleButtonClick('Sales')}
                >
                    Sales
                </button>
                <button
                    className={selectedButton === 'Purchases' ? 'selected' : ''}
                    onClick={() => handleButtonClick('Purchases')}
                >
                    Purchases
                </button>
                <button
                    className={selectedButton === 'My Products' ? 'selected' : ''}
                    onClick={() => handleButtonClick('My Products')}
                >
                    My Products
                </button>
            </div>

            <div className="products">
                {renderProducts()} {/* Aquí se renderizan los productos según el botón seleccionado */}
            </div>

            {error && <p>Error: {error}</p>}
        </div>
    );
};
export default UserNav;