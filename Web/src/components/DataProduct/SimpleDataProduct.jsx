import './SimpleDataProduct.css';

const SimpleDataProduct = ({ owner }) => {
    return (
        <div className="SimpleDataProduct">
            <p>Nombre del Producto</p>
            <p className="Owner">{owner}</p>
        </div>
    );
};

export default SimpleDataProduct;