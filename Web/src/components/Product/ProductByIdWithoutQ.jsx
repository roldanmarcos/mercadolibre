import "./ProductByIdWithoutQ.css"
import ProductById from "./ProductById";
import ProductQuestionsWithoutQ from "./ProductQuestionsWithoutQ";

const ProductByIdWithoutQ = () => {
    return (
        <div className="ProductByIdWithoutQ">
            <ProductById />
            <ProductQuestionsWithoutQ />
        </div>
    );
};

export default ProductByIdWithoutQ;