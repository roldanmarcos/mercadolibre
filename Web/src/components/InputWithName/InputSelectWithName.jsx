import InputSelect from '../InputSelect/InputSelect';
import './InputSelectWithName.css';


const InputSelectWithName = ({name}) => {
    return (
        <div className="InputSelectWithName">
            <span>{name}</span>
            <InputSelect/>
        </div>
    );
};

export default InputSelectWithName;