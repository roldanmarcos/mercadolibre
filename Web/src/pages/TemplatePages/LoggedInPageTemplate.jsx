import LoggedInHeader from '../../components/Header/LoggedInHeader';
import './LoggedInPageTemplate.css';

const LoggedInPageTemplate = ({ children }) => {
    return (
        <div className="LoggedInPageTemplate">
            <LoggedInHeader />
            <div className="content">
                {children}
            </div>
        </div>
    );
};

export default LoggedInPageTemplate;