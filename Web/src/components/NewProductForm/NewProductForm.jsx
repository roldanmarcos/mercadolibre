import InputWithName from "../InputWithName/InputWithName";
import InputSelectWithName from "../InputWithName/InputSelectWithName";
import "./NewProductForm.css";

const NewProductForm = () => {
    return (
        <div className="NewProductForm">
            <h2>New Product</h2>
            <div className="top">
                <InputWithName name="Title"/>
                <InputWithName name="Description"/>
                <InputWithName name="Price"/>
                <InputWithName name="Stock"/>
                <InputWithName name="Shipping"/>
                <InputSelectWithName name="Categories" />
            </div>
            <div className="horizontal-line"></div>
            <div className="bottom">
                <div className="images">
                    <InputWithName name="Imagenes" />
                </div>
            </div>
        </div>
    );
};

export default NewProductForm;