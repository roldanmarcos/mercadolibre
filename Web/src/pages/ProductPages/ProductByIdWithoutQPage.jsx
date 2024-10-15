import PageTemplate from "../TemplatePages/PageTemplate";
import ProductById from "../../components/Product/ProductById"
import ProductQuestionsWithoutQ from "../../components/Product/ProductQuestionsWithoutQ"

const ProductByIdWithoutQPage = () => {
    return (
        <PageTemplate>
            <ProductById />
            <ProductQuestionsWithoutQ />
        </PageTemplate>
    );
};

export default ProductByIdWithoutQPage;