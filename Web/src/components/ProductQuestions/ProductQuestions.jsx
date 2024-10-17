import './ProductQuestions.css';
import InputPlaceholder from '../InputPlaceholder/InputQuestion';
import Button from '../Button/Button';
import service from '../../service/Api';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import arrowResponse from '../../assets/icons/arrowResponse.svg'

const ProductQuestionsWithoutQ = () => {
    const { id } = useParams();
    const [text, setText] = useState('');
    const [questions, setQuestions] = useState([]);
    const [error, setError] = useState(null);
    const [answer, setAnswer] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const productData = await service.getProductByID(id);
                console.log("Datos del producto:", productData); 
                setQuestions(Array.isArray(productData.question) ? productData.question : []);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchProduct();
    }, [id]);

    const askQuestion = async () => {
        try {
            await service.addQuestionProduct(id, text);
            setQuestions([...questions, { text, response: null }]);
            setText('');
            toast.success('Pregunta enviada con éxito');
        } catch (error) {
            toast.error('Error al realizar la compra: ' + (error.message || "Error desconocido"));
        }
    }

    const answerQuestion = async () => {
        try {
            await service.addAnswerProduct(id, text);
            toast.success('Pregunta enviada con éxito');
        } catch (error) {
            toast.error('Error al realizar la compra: ' + (error.message || "Error desconocido"));
        }
    }

    return (
        <div className="ProductQuestionsWithoutQ">
            <h1>Preguntas</h1>
            <div className='horizontal-line'></div>
            <div className='q-box'>
                <div className='your-q'>
                    <InputPlaceholder value={text} onChange={(e) => setText(e.target.value)} />
                    <Button text="Preguntar" onClick={askQuestion}></Button>
                </div>
                <div className='qs'>
                    <p className='lq'>Últimas preguntas</p>
                    <div className='qs-box'>
                        {questions.length > 0 ? (
                            questions.map((question, index) => (
                                <div key={index} className='question-block'>
                                    <p className='nq'> {question.text}</p>
                                    {question.response && (
                                        <p className='response'>
                                            <img src={arrowResponse} className='arrow-response'/>
                                            {question.response}
                                        </p>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className='nq'>Este producto no tiene preguntas</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductQuestionsWithoutQ;