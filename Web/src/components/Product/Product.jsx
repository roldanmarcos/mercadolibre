import SimpleDataProduct from '../DataProduct/SimpleDataProduct';
import FavButton from '../Button/FavButton'
import './Product.css';
import { Link } from 'react-router-dom';

const Product = ({product}) => {
    return (
        <div className="Product">
            <FavButton />
            <Link className="producto" key={product.id} to={`/product/${product.id}`}>
            <div className="Product-top">
                <img src={product.images[0]} alt={`${product.owner.name}'s product`} />
            </div>
            </Link>
            <div className="horizontal-line"></div>
            <div className="Product-bottom">
                <SimpleDataProduct product={product}/>
                <p className="price">$ {product.price.toFixed(2)}</p>
                <p className="installments">{product.installments}</p>
            </div>
        </div>
    );
};

export default Product;