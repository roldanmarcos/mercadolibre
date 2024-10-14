import Amount from '../Amount/Amount';
import DataProduct from '../DataProduct/DataProduct';
import './CartProduct.css';

const CartProduct = ({ name, price, priceProduct, image, owner }) => {
    return (
        <div className="CartProduct">
            <div className="Top">
                <DataProduct name={name} image={image} owner={owner} />
                <Amount />
                <p className="topPrice">$ {priceProduct.toFixed(2)}</p>
            </div>
            <div className="Bottom">
                <p className="left">Envío</p>
                <p className="right">$ {price.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default CartProduct;

