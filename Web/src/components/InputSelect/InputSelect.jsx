import './InputSelect.css' 
import chevronDown from '../../assets/icons/chevronDownIcon.svg'

const InputSelect = () => {
    return (
        <div className="InputSelect">
            <input 
                type="text" 
                placeholder="Seleccionar"
            />
             <button aria-label="Seleccionar">
                <img src={chevronDown} alt="Seleccionar" className="chevronDown" />
            </button>
        </div>
    );
};

export default InputSelect;