import "./ProductByIdWQ.css"
import ProductById from "./ProductById";
import ProductQuestionsWithQ from "../ProductQuestions/ProductQuestionsWithQ";

const ProductByIdWithQ = () => {
    return (
        <div className="ProductByIdWQ">
            <ProductById />
            <ProductQuestionsWithQ />
        </div>
    );
};

export default ProductByIdWithQ;