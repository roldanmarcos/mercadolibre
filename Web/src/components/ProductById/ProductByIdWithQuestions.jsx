import "./ProductByIdWQ.css"
import ProductById from "./ProductById";
import ProductQuestions from "../ProductQuestions/ProductQuestions";

const ProductByIdWithQuestions = ({ isLoggedIn }) => {
    return (
        <div className="ProductByIdWQ">
            <ProductById isLoggedIn={isLoggedIn}/>
            <ProductQuestions />
        </div>
    );
};

export default ProductByIdWithQuestions;