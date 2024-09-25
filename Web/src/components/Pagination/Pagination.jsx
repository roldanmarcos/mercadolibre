import './Pagination.css';
import { useState } from 'react'; 
import leftArrowIcon from '../../assets/leftArrowIcon.svg';
import rightArrowIcon from '../../assets/rightArrowIcon.svg';

const Pagination = ({ totalPages }) => {
    const [currentPage, setCurrentPage] = useState(1); // Estado de la página actual

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1); // Disminuye la página si no es la primera
        }
    };

    const goToNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1); // Aumenta la página si no es la última
        }
    };

    return (
        <div className="Pagination">
            <button onClick={goToPreviousPage} className="Pagination-button">
                <img src={leftArrowIcon} alt="Previous" />
            </button>
            <span className="Pagination-text">
                {currentPage} de {totalPages}
            </span>
            <button onClick={goToNextPage} className="Pagination-button">
                <img src={rightArrowIcon} alt="Next" />
            </button>
        </div>
    );
};

export default Pagination;