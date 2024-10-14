import './ProductPhotos.css'
import GlassesImg from '../../assets/images/productGlasses.svg';

const ProductPhotos = () => {
    return (
        <div className="ProductPhotos">
                <div className="left">
                    <img src={GlassesImg} alt="Product" />
                    <img src={GlassesImg} alt="Product" />
                    <img src={GlassesImg} alt="Product" />
                </div>
                <div className="main-photo">
                    <img src={GlassesImg} alt="Main Product" />
                </div>
            </div>
    );
};

export default ProductPhotos;