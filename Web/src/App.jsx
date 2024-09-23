import './App.css'
import Header from './components/Header/Header';
import Category from './components/Category/Category';
import  Button from './components/Button/Button';

const App = () => {
  return (
    <div className="App">
        <Header />
        <Category text="Categoría 1"/> 
        <Button text="chupapija"/>
        <Button text="mas chupapija" />
    </div>
  );
}

export default App
