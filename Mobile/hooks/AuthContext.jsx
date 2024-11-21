import { createContext, useEffect, useContext, useState } from "react";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { getToken, removeToken } from "@/resources/Storage";
import Api from "@/service/Api";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [token, setToken] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const storedToken = await getToken();
                if (storedToken) {
                    const userData = await Api.getUser();
                    setUser(userData);
                }
            } catch (error) {
                console.error("Error al restaurar sesión:", error);
                setError("No se pudo restaurar la sesión.");
            }
        };
        initializeAuth();
    }, []);

    const handleLogin = async (email, password) => {

        if (!email || email.trim() === "") {
            Toast.show({
                type: "error",
                text1: "Por favor, ingresa un correo electrónico válido.",
            });
            return;
        }

        if (!password || password.trim() === "") {
            Toast.show({
                type: "error",
                text1: "Por favor, ingresa una contraseña válida.",
            });
            return;
        }

        try {
            const result = await Api.login(email, password);
            setUser(result);

            Toast.show({
                type: "success",
                text1: "Inicio de sesión exitoso",
                text2: "Iniciaste sesión correctamente",
            });
            router.push("/(tabs)/home");
        } catch (err) {
        
            setError("Credenciales inválidas, intenta nuevamente.");
            Toast.show({
                type: "error",
                text1: "Error de Inicio de sesión",
                text2: "Hubo un problema al iniciar sesión, intenta nuevamente.",
            });
        }
    };

    const handleLogout = async () => {
        await removeToken();
        setUser(null);
        setToken("");
        router.push("/(tabs)/user");
    };

    return (
        <AuthContext.Provider value={{ user, token, handleLogout, handleLogin, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => useContext(AuthContext);