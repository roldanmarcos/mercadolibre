import axios from 'axios';

const baseUrl = 'http://localhost:7070';

// Función para realizar el login
const login = async (email, password) => {
  try {
    const response = await axios.post(`${baseUrl}/login`, {
      email: email,
      password: password
    });
    // Aquí se asume que el token viene en los headers de la respuesta
    const token = response.headers['Authorization'];
    return { token, user: response.data }; // Retorna el token y los datos del usuario
  } catch (error) {
    console.error("Error al iniciar sesión: ", error);
    throw error;
  }
};

const register = async (newUser) => {
    try {
      const response = await axios.post(`${baseUrl}/register`, {
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        image: newUser.image
      });
  
      // Aquí se asume que el token viene en los headers de la respuesta
      const token = response.headers['Authorization'];
      return { token, user: response.data }; // Retorna el token y los datos del usuario
    } catch (error) {
      console.error("Error al registrar usuario: ", error.response.data.message);
      throw error;
    }
  };

  const getUser = async (token) => {
    try {
      const response = await axios.get(`${baseUrl}/user`, {
        headers: { Authorization: token }
      });
      return response.data; // Retorna la información del usuario
    } catch (error) {
      console.error("Error al obtener los datos del usuario: ", error.response.data.message);
      throw error;
    }
  };

  const getAllProducts = async (page) => {
    try {
        const response = await axios.get(`${baseUrl}/products?page=${page}`);
        return {
          products: response.data.products,
          totalPages: response.data.amountOfPages 
      };
    } catch (error) {
        console.error("Error al obtener los productos", error.response?.data?.message || error.message);
        throw error;
    }
};


export default {
    login,
    register,
    getUser,
    getAllProducts
};