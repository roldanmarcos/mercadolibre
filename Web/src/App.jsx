import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserPageWithoutU from "./pages/UserPage/UserPageWithoutU";
import UserPageWithU from "./pages/UserPage/UserPageWithU";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/categories" element={<CategoriesPage />} /> */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/users" element={<UserPageWithoutU/>} />
          <Route path="/user" element={<UserPageWithU/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
