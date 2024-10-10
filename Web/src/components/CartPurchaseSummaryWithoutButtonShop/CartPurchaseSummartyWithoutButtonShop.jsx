import './CartPurchaseSummartyWithoutButtonShop';

const CartPurchaseSummaryWithoutButtonShop = ({quantityProducts, quantityShipping, priceProduct, priceShipping}) => {
    return (
        <div className="CartPurchaseSummartyWithoutButtonShop">
            <p className="cartPurchaseSummaryTitle">Resumen de compra</p>
            
            <div className="summaryRow">
                <p className="productosTitle">Productos ({quantityProducts})</p>
                <p className="price"> $ {priceProduct}</p>
            </div>
            
            <div className="summaryRow">
                <p className="enviosTitle">Envíos ({quantityShipping}) </p>
                <p className="price"> $ {priceShipping} </p>
            </div>
            
            <div className="totalRow">
                <p className="totalTitle">Total</p>
                <p className="totalPrice"> $ {priceProduct + priceShipping} </p> {/* emm??*/ }
            </div>
        </div>
    );
};

export default CartPurchaseSummaryWithoutButtonShop;