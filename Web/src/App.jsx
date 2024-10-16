import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from './pages/HomePage/HomePage';
import LoginForm from '../components/LoginForm/LoginForm';
import RegisterForm from '../components/RegisterForm/RegisterForm';
import UserPageWithoutU from "./pages/UserPage/UserPageWithoutU";
import UserPageWithU from "./pages/UserPage/UserPageWithU";
import EditForm from '../../components/EditForm/EditForm';
import NewProductForm from '../../components/NewProductForm/NewProductForm';
import CartWithProducts from '../../components/CartWithProducts/CartWithProducts';
import Purchase from '../components/Purchase/Purchase';
import ProductByIdWithoutQ from "../../components/Product/ProductByIdWithoutQ"
import ProductByIdWithQ from "../../components/Product/ProductByIdWithQ"
import CategoryProductsPage from "./pages/CategoriesPages/CategoryProductsPage";
import SearchPage from "./pages/SearchPages/SearchPage";
import PageTemplate from "./pages/TemplatePages/PageTemplate";

const App = () => {
  return (
    <PageTemplate >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/users" element={<UserPageWithoutU />} />
          <Route path="/user" element={<UserPageWithU />} />
          <Route path="/editProduct/:id" element={<EditForm />} />  
          <Route path="/newProduct" element={<NewProductForm />} />              
          <Route path="/cart" element={<CartWithProducts />} />   
          <Route path="/purchase" element={<Purchase />} />  
          <Route path="/product" element={<ProductByIdWithoutQ/>} /> 
          <Route path="/product2" element={<ProductByIdWithQ/>} />
          <Route path="/category/:id" element={<CategoryProductsPage />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>
      </BrowserRouter>
    </PageTemplate >
  );
}

export default App;
