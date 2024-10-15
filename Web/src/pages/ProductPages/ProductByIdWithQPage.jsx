import PageTemplate from "../TemplatePages/PageTemplate";
import ProductById from "../../components/Product/ProductById"

const ProductByIdWithQPage = () => {
    return (
        <PageTemplate>
            <ProductById />
            {/* <ProductQuestionsWithQ />*/}
        </PageTemplate>
    );
};

export default ProductByIdWithQPage;