import './ProductHorizontal.css'
import ProductPhotos from './ProductPhotos';
import ProductInfo from './ProductInfo'

const ProductHorizontal = () => {
    return (
        <div className="ProductHorizontal">
            <ProductPhotos />
            <ProductInfo />
        </div>
    );
};

export default ProductHorizontal;