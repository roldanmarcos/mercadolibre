import './App.css'
import Header from './components/Header/Header';
import Category from './components/Category/Category';
import Button from './components/Button/Button';
import BasicButton from './components/Button/BasicButton';

const App = () => {
  return (
    <div className="App">
        <Header />
        <Category text="Categoría 1"/> 
        <Button text="boton"/>
        <Button text="boton2" />
        <BasicButton text="boton basico" />
    </div>
  );
}

export default App
