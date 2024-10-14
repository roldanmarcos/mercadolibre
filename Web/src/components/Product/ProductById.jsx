import BasicButton from '../Button/BasicButton';
import './ProductById.css'

const ProductById = () => {
    return (
        <div className="ProductById">
            <link to="/categories">
                <BasicButton text="Categorias" />
            </link>
        </div>
    );
};

export default ProductById;