import InputWithName from "../InputWithName/InputWithName";
import InputSelectWithName from "../InputWithName/InputSelectWithName";
import InputWithNameBigger from "../InputWithName/InputWithNameBigger";
import InputWithNameClave from "../InputWithName/InputWithNameClave";
import InputValor from "../InputPlaceholder/InputValor";
import Button from "../Button/Button"
import "./NewProductForm.css";
import { useEffect ,useState } from "react";
import service from '../../service/Api'
import BasicButton from "../Button/BasicButton";

const NewProductForm = () => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState(0.0)
    const [stock, setStock] = useState(0)
    const [shipping, setShipping] = useState({price:''})
    const [categorie, setCategorie] = useState({id:'',name:''})
    const [images, setImages] = useState([])
    const [characteristics, setCharacteristics] = useState([])
    const [error, setError] = useState('')
    const [name, setName] = useState('')
    const [value, setValue] = useState('')
    
    
    const borrar = (index) => {
        setCharacteristics(characteristics.filter((_, i) => i !== index));        
    }


    const handleCharacteristics = async () => {
        setCharacteristics([...characteristics,{name, value}])
        setName('')
        setValue('')
    }

    const handleCreateProduct = async () => {
        try {
            console.log(title,description,price)
            const {product, token} = service.createNewProduct(title,description,price,stock,shipping,categorie,images,characteristics)
            console.log(product)
        } catch (err) {
            console.error('Error en el login:', err.message);
            setError('Credenciales inválidas, intenta nuevamente.');
        }
    }
    return (
        <div className="NewProductForm">
            <h2>New Product</h2>
            <div className="top">
                <InputWithName 
                    name="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}/>
                <InputWithName 
                    name="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}/>
                <InputWithName 
                    name="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}/>
                <InputWithName 
                    name="Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}/>
                <InputWithName 
                    name="Shipping"
                    value={shipping.price}
                    onChange={(e) => setShipping({...shipping, price: e.target.value})}/>
                <InputSelectWithName 
                    name="Categories" 
                    value={categorie}
                    onChange={(e) => setCategorie(e.target.value)}/>
            </div>
            <div className="horizontal-line"></div>
            <div className="centre">
                {/* <InputWithNameBigger 
                    name="Imagene
                    value={images}
                    onChange={(e) => setImages(e.target.value)} />
                <Button text="Agregar imagen" /> */}
            </div>
            <p>No agregaste ninguna imagen</p>
            <div className="horizontal-line"></div>
            <div className="bottom">
                <InputWithNameClave 
                    name="Caracteristicas"
                    value={name}
                    onChange={(e) => setName(e.target.value)}/>
                <InputValor 
                    name="Caracteristicas valor"
                    value={value}
                    onChange={(e) => setValue(e.target.value)} />
                <Button text="Agregar" onClick={handleCharacteristics}  />
            </div>
            <div className="Caracteristicas" >
                {characteristics.length > 0 ? (
                    characteristics.map((item,index)=>(
                        <div className="listaCaracteristicas" key= {index}> 
                            <span className="caracteristica"> {item.name}:{item.value} </span>
                            <BasicButton text="borrar" onClick={() => borrar(index)}> </BasicButton>
                        </div>
                    ))
                ): ( <p>No agregaste ninguna caracteristica</p>)}
            </div>
            <div className="horizontal-line"></div>
            <Button text="Create"  onClick={handleCreateProduct}/>
        </div>
    );
};

export default NewProductForm;