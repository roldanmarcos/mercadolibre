import { Link } from 'react-router-dom';
import BasicButton from '../Button/BasicButton';
import ChevronRightIcon from '../../assets/icons/chevronRightIcon.svg';
import ProductHorizontal from '../Product/ProductHorizontal'
import ProductCharacteristics from '../Product/ProductCharacteristics'
import ProductDescription from '../Product/ProductDescription'
import RelatedProducts from '../Product/RelatedProducts'
// import service from '../../service/Api';
// import categoryNames from '../../pages/CategoriesPages/CategoryProductsPage'
import './ProductById.css';

const ProductById = () => {
    // const {id} = useParams(); 
    // const [category, setCategory] = useState(""); 
    // useEffect(() => {
    //     const fetchCategory = async () => {
    //         try {
    //             const categoryName = await service.getCategoryByID(id);
    //             setCategory(categoryName);
    //         } catch (error) {
    //             console.error("No se pudo obtener la categoría:", error);
    //         }
    //     };
    //     fetchCategory();
    // }, [id]);

    return (
        <div className="ProductById">
            <div className="categorie">
                <Link to="/categories">
                    <BasicButton text="Categorias" />
                </Link>
                <img src={ChevronRightIcon} alt="to" />
                {/* <Link to={`/product/${id}`}>
                    <BasicButton text={categoryNames[id] || "Cargando..."} />
                </Link> */}
                {/* <Link to={`/product/${id}`}> */}
                <Link to="/product">
                    <BasicButton text="category_name" /> 
                </Link>
            </div>
            <ProductHorizontal />
            <ProductCharacteristics />
            <ProductDescription />
            <RelatedProducts />
        </div>
    );
};

export default ProductById;

