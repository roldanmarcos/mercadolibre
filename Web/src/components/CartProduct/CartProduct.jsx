import './CartProduct.css';

const CartProduct = ({price, priceProduct}) => {
    return (
        <div className="CartProduct">
            <div className="Top"></div>
                {/* <p>{priceProduct}</p> */}
            <div className="Bottom">
                <p className="left">Envío</p>
                <p className="right">{price}</p>
            </div>
        </div>
    );
};

export default CartProduct;