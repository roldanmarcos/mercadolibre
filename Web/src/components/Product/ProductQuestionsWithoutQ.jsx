import './ProductQuestionsWithoutQ.css';
import Imput from '../InputPlaceholder/InputQuestion'
import Button from '../Button/Button';

const ProductQuestionsWithoutQ = () => {
    return (
        <div className="ProductQuestionsWithoutQ">
            <h>Preguntas</h>
            <div className='horizontal-line'></div>
            <div className='q-box'>
                <div className='your-q'>
                    <Imput />
                    <Button text="Preguntar"></Button>
                </div>
            </div>
        </div>
    );
};

export default ProductQuestionsWithoutQ;