import './InputQuestion.css' 

const InputQuestion = ({type = 'text', value, onChange}) => {
    return (
        <input className="InputQuestion"
            type={type}
            value={value}
            onChange={onChange}
            placeholder="Haz tu pregunta aquí..."  />
        
    );
};

export default InputQuestion;