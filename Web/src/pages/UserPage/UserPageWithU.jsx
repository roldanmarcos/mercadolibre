import LoggedInPageTemplate from '../TemplatePages/LoggedInPageTemplate'
import React from "react";
import './UserPageWithU.css'
import Avatar from '../../components/Avatar/Avatar'
import image from '../../assets/images/avatarImage.svg'
import Product from '../../components/Product/Product'
import Pagination from '../../components/Pagination/Pagination'
import BasicButton from '../../components/Button/BasicButton';
import Button from '../../components/Button/Button';
import UserNav from '../../components/UserNav/UserNav';
import { Link } from 'react-router-dom';
import { useState , useEffect} from 'react';
import service from '../../service/Api'

const UserPageWithU = () => {
    const [products, setProducts] = useState([]);
    const [userName, setUserName] = useState('')

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const user = await service.getUser();
                setUserName(user.name);
                setProducts(user.products);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchUser();
    }, []); 


    return (
        <LoggedInPageTemplate>
            <div className="avatar-container">
                <Avatar name={userName || 'Usuario'} image={image} />
                <div className="button-group">
                    <Link to="/newProduct">
                        <BasicButton text="+ Agregar producto" />
                    </Link>
                    <Link to="/login">
                        <Button text="Logout" />
                    </Link>
                </div>
            </div>
            <div className="menu">
                <UserNav />
            </div>
        </LoggedInPageTemplate>
    );
};

export default UserPageWithU;