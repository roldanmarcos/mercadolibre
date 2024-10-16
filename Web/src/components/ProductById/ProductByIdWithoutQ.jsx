import "./ProductByIdWQ.css"
import ProductById from "./ProductById";
import ProductQuestionsWithoutQ from "../ProductQuestions/ProductQuestionsWithoutQ";

const ProductByIdWithoutQ = () => {
    return (
        <div className="ProductByIdWQ">
            <ProductById />
            <ProductQuestionsWithoutQ />
        </div>
    );
};

export default ProductByIdWithoutQ;