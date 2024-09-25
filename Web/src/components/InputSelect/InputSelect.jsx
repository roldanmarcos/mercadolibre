import './InputSelect.css' 
import chevronDown from '../../assets/chevronDown.svg'

const InputSelect = () => {
    return (
        <div className="InputSelect">
            <input 
                type="text" 
                placeholder="Seleccionar"
            />
             <button aria-label="Buscar">
                <img src={chevronDown} alt="Seleccionarr" className="chevronDown" />
            </button>
        </div>
    );
};

export default InputSelect;