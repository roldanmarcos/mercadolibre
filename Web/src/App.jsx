import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserPageWithoutU from "./pages/UserPage/UserPageWithoutU";
import UserPageWithU from "./pages/UserPage/UserPageWithU";
import EditProductPage from "./pages/EditProductPage";
import LoggedInPageTemplate from "./pages/TemplatePages/LoggedInPageTemplate";
import CartEmptyPage from './pages/CartEmptyPage';
import NewProductPage from "./pages/NewProductPage";
import CategoriesPage from "./pages/CategoriesPages/CategoriesPage"
import CartWithProductsPage from "./pages/CartWithProductsPage";
import PurchasePage from "./pages/PurchasePage";
import CategoryProductsPage from './pages/CategoryProductsPage';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/loggedInHome" element={<LoggedInPageTemplate />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/users" element={<UserPageWithoutU/>} />
          <Route path="/user" element={<UserPageWithU/>} />
          <Route path="/editProduct" element={<EditProductPage/>} />
          <Route path="/cart" element={<CartEmptyPage/>} />   
          <Route path="/newProduct" element={<NewProductPage/>} />         
          <Route path="/cart" element={<CartEmptyPage/>} />        
          <Route path="/cart2" element={<CartWithProductsPage/>} />   
          <Route path="/purchase" element={<PurchasePage/>} />   
          <Route path="/category/:id" element={<CategoryProductsPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
