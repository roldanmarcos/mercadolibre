import './ProductQuestionsWithoutQ.css';
import Imput from '../InputPlaceholder/InputQuestion'
import Button from '../Button/Button';

const ProductQuestionsWithoutQ = () => {
    return (
        <div className="ProductQuestionsWithoutQ">
            <h1>Preguntas</h1>
            <div className='horizontal-line'></div>
            <div className='q-box'>
                <div className='your-q'>
                    <Imput />
                    <Button text="Preguntar"></Button>
                </div>
                <div className='qs'>
                    <p className='lq'>Ultimas preguntas</p>
                    <div className='qs-box'>
                        <p className='nq'>Este producto no tiene preguntas</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductQuestionsWithoutQ;