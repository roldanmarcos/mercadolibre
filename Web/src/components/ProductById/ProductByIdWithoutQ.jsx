import "./ProductByIdWQ.css"
import ProductById from "./ProductById";
import ProductQuestions from "../ProductQuestions/ProductQuestions";

const ProductByIdWithoutQ = () => {
    return (
        <div className="ProductByIdWQ">
            <ProductById />
            <ProductQuestions />
        </div>
    );
};

export default ProductByIdWithoutQ;