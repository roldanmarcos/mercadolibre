import BasicButton from '../Button/BasicButton';
import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import './LoginForm.css';

const LoginForm = () => {
    return (
        <div className="LoginForm">
            <h2>Login</h2>
            <InputWithName name="Email"/>
            <InputWithName name="Password"/>
            <Button text="Login"/>
            <BasicButton text="Create new Account"/>
        </div>
    );
};

export default LoginForm;