import SimpleDataProduct from '../DataProduct/SimpleDataProduct';
import './Product.css';

const Product = ({ name, owner, price, installments }) => {
    return (
        <div className="Product">
            <div className="Product-top"></div>
            <div className="horizontal-line"></div>
            <div className="Product-bottom">
                <SimpleDataProduct name={name} owner={owner}/>
                <p className="price">{price}</p>
                <p className="installments">{installments}</p>
            </div>
        </div>
    );
};

export default Product;