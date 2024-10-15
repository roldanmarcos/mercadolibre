import './ProductQuestionsWithQ.css';
import Imput from '../InputPlaceholder/InputQuestion'
import Button from '../Button/Button';

const ProductQuestionsWithQ = () => {
    return (
        <div className="ProductQuestionsWithQ">
            <h>Preguntas</h>
            <div className='horizontal-line'></div>
            <div className='q-box'>
                <div className='your-q'>
                    <Imput />
                    <Button text="Preguntar"></Button>
                </div>
                <div className='qs'>
                    <p className='lq'>Ultimas preguntas</p>
                    {/* <div className='qs-box'>
                        
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default ProductQuestionsWithQ;