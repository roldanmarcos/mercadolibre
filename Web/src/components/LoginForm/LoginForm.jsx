import React, { useState } from 'react';
import BasicButton from '../Button/BasicButton';
import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import loginService from '../../service/Api';
import './LoginForm.css';
import { Link } from 'react-router-dom';

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        console.log('Login button clicked');
        setError('');

        try {
            const { token, user } = await loginService.login(email, password);
            console.log('Usuario logueado:', user);
            console.log('Token:', token);
            localStorage.setItem('token', token);
        } catch (err) {
            console.error('Error en el login:', err.message);
            setError('Credenciales inválidas, intenta nuevamente.');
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