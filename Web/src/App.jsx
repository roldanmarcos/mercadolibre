import './App.css'
import Header from './components/Header/Header';
import Category from './components/Category/Category';

const App = () => {
  return (
    <div className="App">
        <Header />
        <Category text="Categoría 1"/> 
    </div>
  );
}

export default App
