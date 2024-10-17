import './FavButton.css';
import starIcon from '../../assets/icons/starIcon.svg';
import starIconFilled from '../../assets/icons/starIconFilled.svg';
import { useEffect, useState } from 'react';
import service from '../../service/Api';

const FavButton = ({ productId, updateLikedProducts }) => {
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        const checkIfLiked = async () => {
            const user = await service.getUser();
            const isProductLiked = user.likedProducts.some(product => product.id === productId);
            setIsLiked(isProductLiked);
        };
        checkIfLiked();
    }, [productId]);

    const toggleLiked = async () => {
        try {
            const updatedProduct = await service.likeProduct(productId); 
            console.log(updatedProduct) 
            setIsLiked(!isLiked);
            updateLikedProducts(updatedProduct); 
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
