import { Link, useParams } from 'react-router-dom';
import BasicButton from '../Button/BasicButton';
import ChevronRightIcon from '../../assets/icons/chevronRightIcon.svg';
import ProductHorizontal from '../Product/ProductHorizontal'
import ProductCharacteristics from '../Product/ProductCharacteristics'
import ProductDescription from '../Product/ProductDescription'
import RelatedProducts from '../Product/RelatedProducts'
import service from '../../service/Api';
import './ProductById.css';
import { useEffect, useState } from 'react';

const ProductById = () => {
    const {id} = useParams();
    const [categoryId, setCategoryId] = useState('');
    const [categoryName, setCategoryName] = useState('');
    const [error, setError] = useState(null);
    // const [productName, setProductName] = use

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const productData = await service.getProductByID(id);
                setCategoryId(productData.category.id);
                setCategoryName(productData.category.name);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="ProductById">
            <div className="category">
                <Link to="/categories">
                    <BasicButton text="Categorias" />
                </Link>
                <img src={ChevronRightIcon} alt="to" />
                <Link to={`/category/${categoryId}`}>
                    <BasicButton text={categoryName} />
                </Link>
                {/* <Link to={`/product/${id}`}> */}
                {/* <Link to="/product">
                    <BasicButton text="category_name" /> 
                </Link> */}
            </div>
            <ProductHorizontal />
            <ProductCharacteristics />
            <ProductDescription />
            <RelatedProducts />
        </div>
    );
};

export default ProductById;

