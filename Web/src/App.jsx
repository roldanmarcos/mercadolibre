import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserPageWithoutU from "./pages/UserPage/UserPageWithoutU";
import UserPageWithU from "./pages/UserPage/UserPageWithU";
import EditProductPage from "./pages/EditProductPage";
import LoggedInPageTemplate from "./pages/LoggedInPageTemplate";
import CartEmptyPage from './pages/CartEmptyPage';
import CategoriesPage from "./pages/CategoriesPage"

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/loggedInHome" element={<LoggedInPageTemplate />} />
          {/* <Route path="/categories" element={<CategoriesPage />} /> */}
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/users" element={<UserPageWithoutU/>} />
          <Route path="/user" element={<UserPageWithU/>} />
          <Route path="/editProduct" element={<EditProductPage/>} />
          <Route path="/cart" element={<CartEmptyPage/>} />          
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
