import { Link, useParams } from 'react-router-dom';
import BasicButton from '../Button/BasicButton';
import ChevronRightIcon from '../../assets/icons/chevronRightIcon.svg';
import service from '../../service/Api';
// import categoryNames from '../../pages/CategoriesPages/CategoryProductsPage'
import './ProductById.css';

const ProductById = () => {
    const {id} = useParams(); 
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
                <Link to={`/product/${id}`}>
                    <BasicButton text="category_name" />
                </Link>
            </div>
            <div className= "product">
                <div className="product-left" >
                    <div className="product-photos">
                        <img src={ChevronRightIcon} alt="Product"/>
                        <img src={ChevronRightIcon} alt="Product"/>
                        <img src={ChevronRightIcon} alt="Product"/>
                    </div>
                    <img src={ChevronRightIcon} alt="Product"/>
                </div>
            </div>
        </div>
    );
};

export default ProductById;
