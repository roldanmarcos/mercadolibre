import Category from "../Category/Category";
import "./CategoriesCatalog.css";
import fraganceIcon from "../../assets/icons/fraganceIcon.svg"

const CategoriesCatalog = () => {
    return (
        <div className = "categoriesCatalog">
            <h2> Categories </h2>
            <div className = "categories">
                    <Category text="Fragance" icon={fraganceIcon} />
                    <Category text="Fragance" icon={fraganceIcon} />
                    <Category text="Fragance" icon={fraganceIcon} />
                    <Category text="Fragance" icon={fraganceIcon} />
                    <Category text="Fragance" icon={fraganceIcon} />
                    <Category text="Fragance" icon={fraganceIcon} />
                    <Category text="Fragance" icon={fraganceIcon} />
            </div>
        
        </div>
    );

}

export default CategoriesCatalog;