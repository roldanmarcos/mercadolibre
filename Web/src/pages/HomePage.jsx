import { Link } from 'react-router-dom';
import Button from '../components/Button/Button';
import PageTemplate from './PageTemplate'
import React from "react";

const HomePage = () => {
    return (
        <PageTemplate>
            <Link to="/users">
                <Button text="productosDeUsuarioSinIniciarSesion" />
            </Link>
            <Link to="/user">
                <Button text="usuarioConInicioDeSesion" />
            </Link>
            <Link to="/editProduct">
                <Button text="editProductPage" />
            </Link>
            <Link to="/categories"> 
                <Button text="categorias"/>
            </Link>
            
        </PageTemplate>
    );
};

export default HomePage;