import React, { useState } from 'react';
import BasicButton from '../Button/BasicButton';
import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import loginService from '../../service/Api';
import './LoginForm.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const LoginForm = ({setLoggedIn}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        console.log('Login button clicked');
        setError('');

        try {
            const user = await loginService.login(email, password);
            setLoggedIn(true);
            toast.success('Usuario logueado:', user);
        } catch (err) {
            setError('Credenciales inválidas, intenta nuevamente.');
            toast.error('Error en el login:' + (error.message || "Error desconocido"));
            
        }
    };

    return (
        <div className="LoginForm">
            <h2>Login</h2>
            <InputWithName
                name="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <InputWithName
                name="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {error && <p className="error-message">{error}</p>}
            <Link to="/">
                <Button text="Login" onClick={handleLogin} />
            </Link>
            <Link to="/register">
                <BasicButton text="Create new Account" />
            </Link>
        </div>
    );
};

export default LoginForm;