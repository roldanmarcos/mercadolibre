import './CartPurchaseSummaryWithoutButtonShop.css';

const CartPurchaseSummaryWithoutButtonShop = ({quantityProducts, quantityShipping, priceProduct, priceShipping}) => {
    return (
        <div className="CartPurchaseSummaryWithoutButtonShop">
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
        </div>
    );
};

export default CartPurchaseSummaryWithoutButtonShop;