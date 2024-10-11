import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import PageTemplate from '../TemplatePages/PageTemplate';
import service from '../../service/Api';
import React, {  useEffect, useState } from 'react';
import Product from '../../components/Product/Product';
import './HomePage.css';
import Pagination from '../../components/Pagination/Pagination';

const HomePage = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1); // Estado para la página actual
    const [totalPages, setTotalPages] = useState(1);   // Estado para el total de páginas

    // useEffect para cargar los productos al montar el componente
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
        <PageTemplate>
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
                <Button text="cartEmptyPage" />
            </Link>
            <Link to="/cart2">
                <Button text="cartWithProductsPage" />
            </Link>
            <Link to="/purchase">
                <Button text="Purchase" />
            </Link>
            <Link to="/product">
                <Button text="productWithoutQuestion" />
            </Link>

            <div className="products-list">
                {loading ? (
                    <p>Cargando productos...</p>
                ) : error ? (
                    <p>Error al cargar productos: {error}</p>
                ) : (
                    products.length > 0 ? (
                        <div className="products-grid">
                            {products.map(product => (
                                <Product
                                    key={product.id}
                                    image={product.images[0]}
                                    name={product.title}
                                    owner={product.owner.name} 
                                    price={product.price.toFixed(2)}
                                />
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
            
        </PageTemplate>


    );
};

export default HomePage;