import React, {  useEffect, useState } from 'react';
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
                            {products.map(p => (
                                <Product key={p.id} product={p} />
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
        </>
    );
};

export default HomePage;