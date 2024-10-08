import SimpleDataProduct from '../DataProduct/SimpleDataProduct';
import FavButton from '../Button/FavButton'
import './Product.css';

const Product = ({ image, name, owner, price, installments }) => {
    return (
        <div className="Product">
            <FavButton />
            <div className="Product-top">
                <img src={image} alt={`${owner}'s product`} />
            </div>
            <div className="horizontal-line"></div>
            <div className="Product-bottom">
                <SimpleDataProduct name={name} owner={owner}/>
                <p className="price">$ {price}</p>
                <p className="installments">{installments}</p>
            </div>
        </div>
    );
};

export default Product;