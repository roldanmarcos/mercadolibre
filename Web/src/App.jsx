import './App.css'
import Header from './components/Header/Header';
import Category from './components/Category/Category';
import Button from './components/Button/Button';
import BasicButton from './components/Button/BasicButton';
import CartProduct from './components/CartProduct/CartProduct';
import Amount from './components/Amount/Amount';
import DataProduct from './components/DataProduct/DataProduct';
import ProductImg from '../public/productGlasses.svg'
import Product from './components/Product/Product';
import SimpleDataProduct from './components/DataProduct/SimpleDataProduct';

const App = () => {
  return (
    <div className="App">
        <Header />
        <Category text="Categoría 1"/> 
        <Button text="holis"/>
        <Button text="aguante ui" />
        <BasicButton text="tkmprofes" />
        <CartProduct price="$ 60" priceProduct="$ 1000" image={ProductImg} owner="Pepito"/>
        <Product />
        <SimpleDataProduct owner="Pepita" />
    </div>
  );
}

export default App
