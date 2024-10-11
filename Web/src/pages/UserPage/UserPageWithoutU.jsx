import PageTemplate from "../TemplatePages/PageTemplate";
import React from "react";
import './UserPageWithoutU.css'
import Avatar from '../../components/Avatar/Avatar'
import image from '../../assets/images/avatarImage.svg'
import Product from '../../components/Product/Product'
import productImage from '../../assets/images/productGlassesBigger.svg'
import Pagination from '../../components/Pagination/Pagination'

const UserPageWithoutU = () => {
    return (
        <PageTemplate>
            <div className="avatar">
                <Avatar name="[User name]" image={image}/>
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
        </PageTemplate>
    );
};

export default UserPageWithoutU;