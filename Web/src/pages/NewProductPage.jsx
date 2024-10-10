import NewProductForm from '../components/NewProductForm/NewProductForm';
import LoggedInPageTemplate from './LoggedInPageTemplate';

const NewProductPage = () => {
    return (
        <LoggedInPageTemplate>
            <NewProductForm /> 
        </LoggedInPageTemplate>
    );
};

export default NewProductPage;