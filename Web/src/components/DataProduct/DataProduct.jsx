import './DataProduct.css';

const DataProduct = ({ name, image, owner }) => {
    return (
        <div className="DataProduct">
            <div className="Image">
                <img src={image} alt={`${owner}'s product`} />
            </div>
            <div className="Info">
                <p className="productName">{name}</p>
                <p className="owner">Por {owner}</p>
                <button>Eliminar</button>
            </div>
        </div>
    );
};

export default DataProduct;
