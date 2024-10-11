import LoggedInPageTemplate from './TemplatePages/LoggedInPageTemplate';
import Purchase from '../components/Purchase/Purchase';

const PurchasePage = () => {
    return (
        <LoggedInPageTemplate>
            <Purchase />
        </LoggedInPageTemplate>
    );
};

export default PurchasePage;
