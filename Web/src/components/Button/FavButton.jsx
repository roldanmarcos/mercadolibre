import './FavButton.css';
import starIcon from '../../assets/icons/starIcon.svg';
import starIconFilled from '../../assets/icons/starIconFilled.svg';
import { useEffect, useState } from 'react';
import service from '../../service/Api';

const FavButton = ({ productId, updateLikedProducts }) => {
    const [isLiked, setIsLiked] = useState(false);

    // Verificamos si el producto está "likeado" al cargar
    useEffect(() => {
        const checkIfLiked = async () => {
            const user = await service.getUser();
            const isProductLiked = user.likedProducts.some(product => product.id === productId);
            setIsLiked(isProductLiked);
        };
        checkIfLiked();
    }, [productId]);

    // Función que se llama al darle like al producto
    const toggleLiked = async () => {
        try {
            const updatedProduct = await service.likeProduct(productId); 
            console.log(updatedProduct) // Llamada para darle like al producto
            setIsLiked(!isLiked);
            updateLikedProducts(updatedProduct);  // Actualizamos la lista de productos likeados en el estado global
        } catch (err) {
           return;
        }
    };

    return (
        <div className="FavButton" onClick={toggleLiked}>
            <img src={isLiked ? starIconFilled : starIcon} alt="Favorite icon" />
        </div>
    );
};

export default FavButton;
