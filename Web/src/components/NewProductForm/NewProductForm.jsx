import InputWithName from "../InputWithName/InputWithName";
import InputSelectWithName from "../InputWithName/InputSelectWithName";
import InputWithNameBigger from "../InputWithName/InputWithNameBigger";
import InputWithNameClave from "../InputWithName/InputWithNameClave";
import InputValor from "../InputPlaceholder/InputValor";
import Button from "../Button/Button"
import "./NewProductForm.css";
import { useEffect ,useState } from "react";
import service from '../../service/Api'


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
            <div className="centre">
                <InputWithNameBigger name="Imagenes" />
                <Button text="Agregar imagen" />
            </div>
            <p>No agegaste ninguna imagen</p>
            <div className="horizontal-line"></div>
            <div className="bottom">
                <InputWithNameClave name="Caracteristicas"/>
                <InputValor />
                <Button text="Agregar" />
            </div>
            <p>No agegaste ninguna caracteristica</p>
            <div className="horizontal-line"></div>
            <Button text="Create" />
        </div>
    );
};

export default NewProductForm;