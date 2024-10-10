import EditForm from '../components/EditForm/EditForm';
import LoggedInPageTemplate from './LoggedInPageTemplate';

const EditProductPage = () => {
    return (
        <LoggedInPageTemplate>
            <EditForm /> 
        </LoggedInPageTemplate>
    );
};

export default EditProductPage;