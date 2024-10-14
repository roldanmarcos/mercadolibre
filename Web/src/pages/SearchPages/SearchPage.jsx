import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageTemplate from '../TemplatePages/PageTemplate';
import service from '../../service/Api';
import Product from '../../components/Product/Product';
import Pagination from '../../components/Pagination/Pagination';
import './SearchPage.css';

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
            setTotalPages(response.amountOfPages); // Asegúrate de que esto se configure correctamente
            setLoading(false);
        } catch (error) {
            console.error("Error al cargar los productos: ", error);
            setError(error.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (searchQuery) {
            setCurrentPage(1); // Resetea a la página 1 al buscar algo nuevo
            fetchProducts(); // Llama a fetchProducts para obtener productos
        }
    }, [searchQuery]); // Escuchar cambios solo en searchQuery

    useEffect(() => {
        fetchProducts(); // Llama a fetchProducts cada vez que cambie currentPage
    }, [currentPage]); // Escuchar cambios en currentPage

    if (loading) {
        return (
            <PageTemplate>
                <div className="loading-container">
                    <div className="spinner"></div>
                </div>
            </PageTemplate>
        );
    }

    if (error) return (
        <PageTemplate>
            <div>Error al cargar productos: {error}</div>
        </PageTemplate>
    );

    return (
        <PageTemplate>
            <div className="search-title">
                <h2>Search: {searchQuery}</h2>
            </div>
            <div className="search-product-list">
                {products.length === 0 ? (
                    <div>No hay productos para esa búsqueda.</div> // Mensaje personalizado dentro de PageTemplate
                ) : (
                    products.map((product) => (
                        <Product
                            key={product.id}
                            image={product.images[0]}
                            name={product.title}
                            owner={product.owner.name}
                            price={product.price.toFixed(2)}
                        />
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
        </PageTemplate>
    );
};

export default SearchPage;