import PageTemplate from "../TemplatePages/PageTemplate";
import React, { useState, useEffect } from "react";
import './UserPageWithoutU.css'
import Avatar from '../../components/Avatar/Avatar'
import image from '../../assets/images/avatarImage.svg'
import Product from '../../components/Product/Product'
import productImage from '../../assets/images/productGlassesBigger.svg'
import Pagination from '../../components/Pagination/Pagination'
import { useParams } from "react-router-dom";
import service from '../../service/Api'


const UserPageWithoutU = () => {
    const {id} = useParams() 
    const [products, setProducts] = useState([]);
    const [userName, setUserName] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const user = await service.getUserById(id);
                setProducts(user.products)
                setUserName(user.name)
            } catch (err) {
                console.error("Error fetching user:", err);
                setError(err.message);
            }
        };

        fetchUser();
    }, []);

    return (
        <>
            <div className="avatar">
                <Avatar name={userName} image={image}/>
            </div>
            <div className="user-products">
                {products.length > 0 ? (
                products.map(product => (
                    <Product key={product.id} product={product}/>
                ))
            ) : (
                <p>No hay productos disponibles.</p>
            )}
            </div>
        </>
    );
};

export default UserPageWithoutU;