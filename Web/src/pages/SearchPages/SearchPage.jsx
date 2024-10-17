import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import service from '../../service/Api';
import Pagination from '../../components/Pagination/Pagination';
import './SearchPage.css';
import ProductDisplay from '../../components/ProductDisplay';
import Product from '../../components/Product/Product';

const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('query');
    
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await service.search(searchQuery, currentPage);
            setProducts(response.products);
            setTotalPages(response.amountOfPages);
            setLoading(false);
        } catch (error) {
            console.error("Error al cargar los productos: ", error);
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (searchQuery) {
            setCurrentPage(1);
            fetchProducts();
        }
    }, [searchQuery]);

    useEffect(() => {
        fetchProducts();
    }, [currentPage]);

    if (loading) {
        return (
                <div className="loading-container">
                    <div className="spinner"></div>
                </div>
        );
    }

    if (error) return (
            <div>Error al cargar productos: {error}</div>
    );

    return (
        <>
            <div className="search-title">
                <h2>Search: {searchQuery}</h2>
            </div>
            <div className="search-product-list">
                {products.length === 0 ? (
                    <div>No hay productos para esa búsqueda.</div>
                ) : (
                    products.map((product) => (
                        <Product key={product.id} product={product}/>
                    ))
                )}
            </div>
            {totalPages > 1 && (
                <Pagination 
                    currentPage={currentPage} 
                    totalPages={totalPages} 
                    setCurrentPage={setCurrentPage} 
                />
            )}
        </>
    );
};

export default SearchPage;