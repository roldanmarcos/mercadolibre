import './Category.scss';

const Category = ({ icon, text }) => {
    return (
        <div className="Category">
            <img src={icon} alt="Category Icon" className="category-icon" />
            <p>{text}</p>
        </div>
    );
};

export default Category;