import './RelatedProducts.css';
import Glasses from '../../assets/images/productGlassesBigger.svg'
import Product from './Product';

const RelatedProducts = () => {
    return (
        <div className='RelatedProducts' >
            <h1>Productos relacionados</h1>
            <div className="line"></div>
            <div className="products">
                {/* <Product image={Glasses} name='Green and Black Glasses' owner='Emily Johnson' price='65.16' installments='En 12 cuotas de $5.16' />
                <Product image={Glasses} name='Green and Black Glasses' owner='Emily Johnson' price='65.16' installments='En 12 cuotas de $5.16' />
                <Product image={Glasses} name='Green and Black Glasses' owner='Emily Johnson' price='65.16' installments='En 12 cuotas de $5.16' />
                <Product image={Glasses} name='Green and Black Glasses' owner='Emily Johnson' price='65.16' installments='En 12 cuotas de $5.16' />
                <Product image={Glasses} name='Green and Black Glasses' owner='Emily Johnson' price='65.16' installments='En 12 cuotas de $5.16' />
                <Product image={Glasses} name='Green and Black Glasses' owner='Emily Johnson' price='65.16' installments='En 12 cuotas de $5.16' /> */}
            </div>
        </div>
    );
};

export default RelatedProducts;