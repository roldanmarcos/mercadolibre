import './EditForm.css';
import InputWithName from '../InputWithName/InputWithName';
import Button from '../Button/Button';

const EditForm = () => {
    return (
        <div className="EditForm">
            <h2>Editar</h2>
            <div className="product-data">
                <InputWithName name="Title"/>
                <InputWithName name="Description"/>
                <InputWithName name="Price"/>
                <InputWithName name="Stock"/>
                <InputWithName name="Shipping"/>
                <InputWithName name="Category"/>
            </div>
            <div className="horizontal-line"></div>
            <div className="imagenes-menu">
                <div className='add-image'>
                <InputWithName name="Imagenes"/>
                <Button text="Agregar Imagen"/>
                </div>
            </div>
            <div className="horizontal-line"></div>
            <div className="horizontal-line"></div>
        </div>
    );
};

export default EditForm;