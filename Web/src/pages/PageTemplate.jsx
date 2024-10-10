import Header from '../components/Header/Header'
import LoggedInHeader from '../components/Header/LoggedInHeader';
import './PageTemplate.css';

const PageTemplate = ({ children }) => {
    return (
        <div className="PageTemplate">
            <Header />
            <div className="content">
                {children}
            </div>
        </div>
    );
};

export default PageTemplate;