import { Link } from 'react-router-dom';
import Button from '../components/Button/Button';
import PageTemplate from './PageTemplate'
import React from "react";

const HomePage = () => {
    return (
        <PageTemplate>
            <Link to="/loggedInHome">
                <Button text="LoggedInTemplatePage" />
            </Link>
            <Link to="/users">
                <Button text="productosDeUsuarioSinIniciarSesion" />
            </Link>
            <Link to="/user">
                <Button text="usuarioConInicioDeSesion" />
            </Link>
            <Link to="/editProduct">
                <Button text="editProductPage" />
            </Link>
            <Link to="/cart">
                <Button text="cartEmptyPage" />
            </Link>
            <Link to="/cart2">
                <Button text="cartWithProductsPage" />
            </Link>
            <Link to="/purchase">
                <Button text="Purchase" />
            </Link>
        </PageTemplate>
    );
};

export default HomePage;