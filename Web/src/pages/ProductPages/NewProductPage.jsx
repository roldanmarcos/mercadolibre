import NewProductForm from '../../components/NewProductForm/NewProductForm';
import LoggedInPageTemplate from '../TemplatePages/LoggedInPageTemplate';

const NewProductPage = () => {
    return (
        <LoggedInPageTemplate>
            <NewProductForm /> 
        </LoggedInPageTemplate>
    );
};

export default NewProductPage;