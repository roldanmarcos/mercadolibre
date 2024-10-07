import InputPlaceholder from '../InputPlaceholder/InputPlaceholder';
import './InputWithName.css';

const InputWithName = ({name}) => {
    return (
        <div className="InputWithName">
            <span>{name}</span>
            <InputPlaceholder />
        </div>
    );
};

export default InputWithName;