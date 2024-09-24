import './App.css'
import Header from './components/Header/Header';
import Category from './components/Category/Category';
import Button from './components/Button/Button';
import BasicButton from './components/Button/BasicButton';
import CartProduct from './components/CartProduct/CartProduct';
import Amount from './components/Amount/Amount';
import DataProduct from './components/DataProduct/DataProduct';

const App = () => {
  return (
    <div className="App">
        <Header />
        <Category text="Categoría 1"/> 
        <Button text="holis"/>
        <Button text="aguante ui" />
        <BasicButton text="tkmprofes" />
        <CartProduct price="$ 60" priceProduct="$ 1000"/>
    </div>
  );
}

export default App
