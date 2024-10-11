import './EditForm.css';
import InputWithName from '../InputWithName/InputWithName';
import Button from '../Button/Button';
import InputSelectWithName from '../InputWithName/InputSelectWithName';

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
                <InputSelectWithName name="Category"/>
            </div>
            <div className="horizontal-line"></div>
            <div className="imagenes-menu">
                <div className="add-image">
                    <InputWithName name="Imagenes"/>
                    <Button text="Agregar Imagen"/>
                </div>
                <div className="images-to-save">
                </div>
            </div>
            <div className="horizontal-line"></div>
            <div className="characteristics">
                <div className="create-charasteristic">
                    <InputWithName name="Caracteristicas"/>
                    <Button text="Agregar"/>
                </div>
                <div className="c-to-save">
                </div>
            </div>
            <div className="horizontal-line"></div>
            <div className="save-button">
                <Button text="Save"/>
            </div>
        </div>
    );
};

export default EditForm;