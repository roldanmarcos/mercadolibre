import './App.css'
import Header from './components/Header/Header';
import Category from './components/Category/Category';
import Button from './components/Button/Button';
import BasicButton from './components/Button/BasicButton';
import CartProduct from './components/CartProduct/CartProduct';
import Amount from './components/Amount/Amount';
import DataProduct from './components/DataProduct/DataProduct';
import ProductImg from '../public/productGlasses.svg'
import ProductImgB from '../public/productGlassesBigger.svg'
import Product from './components/Product/Product';
import Pagination from './components/Pagination/Pagination';
import FraganceIcon from '../public/fragranceIcon.svg';

const App = () => {
  return (
    <div className="App">
        <Header />
        <Category icon= {FraganceIcon} text="Fragances"/> 
        <Button text="Default"/>
        <Button text="Default" />
        <BasicButton text="Default" />
        <CartProduct name="Green and Black Glasses" price="$ 65.16" priceProduct="$ 65.16" image={ProductImg} owner="Por Emily Johnson"/>
        <Product image={ProductImgB} name="Green and Black Glasses" owner="Por Emily Johnson" price="$ 65.16" installments="En 12 cuotas de $5.43"/>
        <Pagination totalPages={10}/>
    </div>
  );
}

export default App
