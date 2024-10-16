import { Link } from 'react-router-dom';
import React, {  useEffect, useState } from 'react';
import Button from '../../components/Button/Button';
import PageTemplate from '../TemplatePages/PageTemplate';
import service from '../../service/Api';
import Product from '../../components/Product/Product';
import Pagination from '../../components/Pagination/Pagination';
import './HomePage.css';

const HomePage = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const fetchProducts = async (page) => {
            try {
                const { products, totalPages } = await service.getAllProducts(page);
                setProducts(products);
                setTotalPages(totalPages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts(currentPage);
    },[currentPage]);

    return (
        <>
            <div className="products-list">
                {loading ? (
                    <p>Cargando productos...</p>
                ) : error ? (
                    <p>Error al cargar productos: {error}</p>
                ) : (
                    products.length > 0 ? (
                        <div className="products-grid">
                            {products.map(product => (
                                //<Link to={`/products/${product.id}`} >
                                <Link key={product.id} to={`/product/${product.id}`}>
                                    <Product
                                        // key={product.id}
                                        image={product.images[0]}
                                        name={product.title}
                                        owner={product.owner.name} 
                                        price={product.price.toFixed(2)}
                                    />
                                </Link>
                                //</Link>
                            ))}
                        </div>
                    ) : (
                        <p>No hay productos disponibles.</p>
                    )
                )}
            </div>
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
            />
            <Link to="/loggedInHome">
                <Button text="LoggedInTemplatePage" />
            </Link>
            <Link to="/users">
                <Button text="productosDeUsuarioSinIniciarSesion" />
            </Link>
            <Link to="/user">
                <Button text="usuarioConInicioDeSesion" />
            </Link>
            <Link to="/editProduct">
                <Button text="editProductPage" />
            </Link>
            <Link to="/cart">
                <Button text="cartWithProductsPage" />
            </Link>
            <Link to="/purchase">
                <Button text="purchase" />
            </Link>
            <Link to="/product/:id">
                <Button text="productWithoutQuestion" />
            </Link>
            <Link to="/product2">
                <Button text="productWithQuestion" />
            </Link>
        </>
    );
};

export default HomePage;