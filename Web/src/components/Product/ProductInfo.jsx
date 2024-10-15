import './ProductInfo.css'
import Button from '../Button/Button';
import ChevronDownIcon from '../../assets/icons/chevronDownIcon.svg';
import FavButton from '../Button/FavButton';

const ProductInfo = () => {
    return (
        <div className="ProductInfo">
            <div className="info">
                <FavButton />
                <p className="title">Green and Black Glasses</p>
                <p className="owner">Por Emily Johnson</p>
                <div className="payment-info">
                    <p className="price">$ 65,16</p>
                    <p className="installments">En 12 cuotas de $5,43</p>
                </div>
                <p className="shipping">Envio: $ 65,16</p>
                <div className="product-stock">
                    <p className="s-disp">Stock disponible</p>
                    <p className="cant-disp">+4 disponibles</p>
                </div>
                <div className="product-quantity">
                    <p>Cantidad:</p>
                    <span>1 unidad</span>
                    <button className="dropdown-button">
                        <img src={ChevronDownIcon} alt="Seleccionar" /> 
                    </button>
                </div>
            </div>
            <div className="buttons">
                <Button text="Agregar al carrito"/>
                <Button text="Editar"/>
            </div>
        </div>
    );
};

export default ProductInfo;