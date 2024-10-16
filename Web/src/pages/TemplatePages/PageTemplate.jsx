import Header from '../../components/Header/Header'
import './PageTemplate.css';
import { Outlet } from 'react-router-dom'

const PageTemplate = ({ isLoggedIn }) => {
    return (
        <div className="PageTemplate">
            <Header isLoggedIn={isLoggedIn}/>
            <div className="content">
                <Outlet />
            </div>
        </div>
    );
};

export default PageTemplate;