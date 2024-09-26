import './FavButton.css';
import starIcon from '../../assets/icons/starIcon.svg';
import starIconFilled from '../../assets/icons/starIconFilled.svg';
import { useState } from 'react'

const FavButton = () => {
    const [isFavorited, setIsFavorited] = useState(false);

    const toggleFavorite = () => {
        setIsFavorited(!isFavorited);
    };

    return (
        <div className="FavButton" onClick={toggleFavorite}>
            <img src={isFavorited ? starIconFilled : starIcon} alt="Favorite icon" />
        </div>
    );
};

export default FavButton;