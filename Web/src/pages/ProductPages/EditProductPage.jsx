import EditForm from '../../components/EditForm/EditForm';
import LoggedInPageTemplate from '../TemplatePages/LoggedInPageTemplate';

const EditProductPage = () => {
    return (
        <LoggedInPageTemplate>
            <EditForm /> 
        </LoggedInPageTemplate>
    );
};

export default EditProductPage;