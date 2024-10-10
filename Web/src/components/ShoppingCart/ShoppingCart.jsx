import './ShoppingCart.css';
import Button from '../Button/Button';
import cartIcon from '../../assets/icons/cartIcon.svg';

const ShoppingCart = () => {
    return (
        <div className="ShoppingCart">
            <img src={cartIcon} alt="Carrito" className="cartIcon" />
            <p className="cartText">Empezá un carrito de compras!</p>
            <div className="buttonCart">
                <Button text="Descubrir productos" />
            </div>
        </div>
    );
};

export default ShoppingCart;
