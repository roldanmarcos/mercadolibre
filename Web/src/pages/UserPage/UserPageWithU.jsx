import LoggedInPageTemplate from '../TemplatePages/LoggedInPageTemplate'
import React from "react";
import './UserPageWithU.css'
import Avatar from '../../components/Avatar/Avatar'
import image from '../../assets/images/avatarImage.svg'
import Product from '../../components/Product/Product'
import productImage from '../../assets/images/productGlassesBigger.svg'
import Pagination from '../../components/Pagination/Pagination'
import BasicButton from '../../components/Button/BasicButton';
import Button from '../../components/Button/Button';
import UserNav from '../../components/UserNav/UserNav';
import { Link } from 'react-router-dom';

const UserPageWithU = () => {
    return (
        <LoggedInPageTemplate>
            <div className="avatar-container">
                <Avatar name="[User name]" image={image} />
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
            <div className="user-products">
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
                <Product name="Green and Black Glasses" owner="Emily Johnson" price="65.16" installments="En 12 cuotas de $5.43" image={productImage}/>
            </div>
            <Pagination totalPages="5"/>
        </LoggedInPageTemplate>
    );
};

export default UserPageWithU;