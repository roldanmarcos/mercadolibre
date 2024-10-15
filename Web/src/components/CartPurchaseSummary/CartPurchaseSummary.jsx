import Button from '../Button/Button';
import './CartPurchaseSummary.css';
import { Link } from 'react-router-dom';

const CartPurchaseSummary = ({quantityProducts, quantityShipping, priceProduct, priceShipping}) => {


    
    return (
        <div className="CartPurchaseSummary">
            <p className="cartPurchaseSummaryTitle">Resumen de compra</p>
            
            <div className="summaryRow">
                <p className="productosTitle">Productos ({quantityProducts})</p>
                <p className="price"> $ {priceProduct.toFixed(2)}</p>
            </div>
            
            <div className="summaryRow">
                <p className="enviosTitle">Envíos ({quantityShipping}) </p>
                <p className="price"> $ {priceShipping.toFixed(2)} </p>
            </div>
            
            <div className="totalRow">
                <p className="totalTitle">Total</p>
                <p className="totalPrice"> $ {(priceProduct + priceShipping).toFixed(2)} </p> {/* emm??*/ }
            </div>

            <div className="buttonShop">
                {/* Pasar datos con state */}
                <Link
                    to={{
                        pathname: "/purchase",
                    }}
                    state={{ quantityProducts: quantityProducts,
                            quantityShipping: quantityShipping,
                            priceProduct: priceProduct,
                            priceShipping: priceShipping }}
                >
                <Button text="Comprar"/>
                </Link>
            </div>
        </div>
    );
};

export default CartPurchaseSummary;
