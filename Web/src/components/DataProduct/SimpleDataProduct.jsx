import './SimpleDataProduct.css';

const SimpleDataProduct = ({ name, owner }) => {
    return (
        <div className="SimpleDataProduct">
            <p className="productName">{name}</p>
            <p className="owner">{owner}</p>
        </div>
    );
};

export default SimpleDataProduct;