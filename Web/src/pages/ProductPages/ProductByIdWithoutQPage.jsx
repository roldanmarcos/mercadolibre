import PageTemplate from "../TemplatePages/PageTemplate";
import ProductByIdWithoutQ from "../ProductPages/ProductByIdWithoutQPage";

const ProductByIdWithoutQPage = () => {
    return (
        <div className="ProductByIdWithoutQPage">
            <PageTemplate>
                <ProductByIdWithoutQ />
            </PageTemplate>
        </div>
    );
};

export default ProductByIdWithoutQPage;