import './DataProduct.css';

const DataProduct = ({ image, owner }) => {
    return (
        <div className="DataProduct">
            <div className="Image">
                <img src={image} alt={`${owner}'s product`} />
            </div>
            <div className="Info">
                <p>Nombre del Producto</p>
                <p>{owner}</p>
                <button>Eliminar</button>
            </div>
        </div>
    );
};

export default DataProduct;
