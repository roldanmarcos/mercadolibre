import './ProductHorizontal.css'
import ProductPhotos from './ProductPhotos';
import ProductInfo from './ProductInfo'

const ProductHorizontal = ({images}) => {
    return (
        <div className="ProductHorizontal">
            <ProductPhotos images={images}/>
            <ProductInfo />
        </div>
    );
};

export default ProductHorizontal;