import InputWithName from "../InputWithName/InputWithName";
import InputSelectWithName from "../InputWithName/InputSelectWithName";
import InputWithNameBigger from "../InputWithName/InputWithNameBigger";
import InputWithNameClave from "../InputWithName/InputWithNameClave";
import InputValor from "../InputPlaceholder/InputValor";
import Button from "../Button/Button";
import "./NewProductForm.css";
import { useEffect, useState } from "react";
import service from '../../service/Api';
import BasicButton from "../Button/BasicButton";

const NewProductForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState(0.0);
    const [stock, setStock] = useState(0);
    const [shipping, setShipping] = useState({ price: '' });
    const [categoryId, setCategoryId] = useState(''); // Almacenar solo el id
    const [images, setImages] = useState([]);
    const [characteristics, setCharacteristics] = useState([]);
    const [error, setError] = useState('');
    const [name, setName] = useState('');
    const [value, setValue] = useState('');
    const [img, setImg] = useState('');

    const deleteCharacteristics = (index) => {
        setCharacteristics(characteristics.filter((_, i) => i !== index));        
    };

    const handleCharacteristics = () => {
        setCharacteristics([...characteristics, { name, value }]);
        setName('');
        setValue('');
    };
    
    const handleImages = () => {
        setImages([...images, img]);
        setImg('');  
    };

    const deleteImage = (index) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleCreateProduct = async () => {
        console.log('Valores actuales:', {
            title,
            description,
            price: parseFloat(price),
            stock: parseInt(stock, 10),
            shipping: { price: parseFloat(shipping.price) },
            categoryId,
            images,
            characteristics
        });
    
        // Validación de campos
        if (!title || !description || price <= 0 || stock <= 0 || !categoryId) {
            setError('Por favor completa todos los campos requeridos.');
            return;
        }
    
        try {
            const { product } = await service.createNewProduct(
                title,
                description,
                parseFloat(price),
                parseInt(stock, 10),
                { price: parseFloat(shipping.price) },
                categoryId,
                images,
                characteristics
            );
            console.log(product);
        } catch (err) {
            console.error('Error al crear el producto:', err.response ? err.response.data : err.message);
            setError('Error al crear el producto, intenta nuevamente.');
        }
    };

    return (
        <div className="NewProductForm">
            <h2>New Product</h2>
            {error && <p className="error">{error}</p>}
            <div className="top">
                <InputWithName 
                    name="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} />
                <InputWithName 
                    name="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)} />
                <InputWithName 
                    name="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)} />
                <InputWithName 
                    name="Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)} />
                <InputWithName 
                    name="Shipping"
                    value={shipping.price}
                    onChange={(e) => setShipping({ ...shipping, price: e.target.value })} />
                <InputWithName  // Cambiado de InputSelectWithName a InputWithName
                    name="Category ID" 
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)} /> {/* Solo guardar el id */}
            </div>
            <div className="horizontal-line"></div>
            <div className="centre">
                <InputWithNameBigger 
                    name="Imagenes"
                    value={img}
                    onChange={(e) => setImg(e.target.value)} />
                <Button text="Agregar imagen" onClick={handleImages} />
                <div className="images">                
                    {images.length > 0 ? (
                        images.map((img, index) => (
                            <div className="imageList" key={index}> 
                                <span className="image"> {img} </span>
                                <BasicButton text="Delete" onClick={() => deleteImage(index)} />
                            </div>
                        ))
                    ) : ( 
                        <p className="imageText"> No agregaste ninguna imagen</p>
                    )}
                </div>
            </div>
            <div className="horizontal-line"></div>
            <div className="bottom">
                <InputWithNameClave 
                    name="Caracteristicas"
                    value={name}
                    onChange={(e) => setName(e.target.value)} />
                <InputValor 
                    name="Caracteristicas valor"
                    value={value}
                    onChange={(e) => setValue(e.target.value)} />
                <Button text="Agregar" onClick={handleCharacteristics} />
            </div>
            <div className="Caracteristicas">
                {characteristics.length > 0 ? (
                    characteristics.map((item, index) => (
                        <div className="listaCaracteristicas" key={index}> 
                            <span className="caracteristica"> {item.name}: {item.value} </span>
                            <BasicButton text="Delete" onClick={() => deleteCharacteristics(index)} />
                        </div>
                    ))
                ) : ( 
                    <p>No agregaste ninguna caracteristica</p>
                )}
            </div>
            <div className="horizontal-line"></div>
            <div className="save-button">
                <Button text="Create" onClick={handleCreateProduct} />
            </div>
        </div>
    );
};

export default NewProductForm;
