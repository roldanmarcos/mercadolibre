import { getToken , removeToken} from "@/resources/Storage";
import Api from "@/service/Api";
import { useRouter } from "expo-router";
import { createContext, useEffect, useContext, useState } from "react";
import Toast from 'react-native-toast-message';

const AuthContext = createContext({});

export const AuthProvider = ({children}) => {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [token,setToken] = useState('')
    const [error, setError] = useState('');
    
    // useEffect(() => {
    //     try {
    //         const token = getToken();
    //         setToken(token);
    //     } catch (error){
    //         setError(error)
    //     }
    // }, [user])
    

    const handleLogout = async () => {
        await removeToken();
        setUser(null);
        setToken('')
        router.push("/(tabs)/user");
    };

    const handleLogin = async (email, password) => {
        try {
            const result = await Api.login(email, password);
            setUser(result);
            Toast.show({
                type: 'success',
                text1: 'Inicio de sesión exitoso',
                text2: 'Iniciaste sesión correctamente',
                
            });
            router.push("/(tabs)/home")
        } catch (err) {
            setError('Credenciales inválidas, intenta nuevamente.');
            Toast.show({
                type: 'error',
                text1: 'Error de Inicio de sesión',
                text2: 'Hubo un problema al iniciar sesión, intenta nuevamente.',
            });
        }
    }


    return (
        <AuthContext.Provider value={{user, token, handleLogout, handleLogin}}> 
            {children}
        </AuthContext.Provider>
    )

}

export const useAuthContext = () => useContext(AuthContext)