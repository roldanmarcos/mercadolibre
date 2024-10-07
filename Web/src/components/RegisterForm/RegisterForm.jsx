import Button from '../Button/Button';
import InputWithName from '../InputWithName/InputWithName';
import './RegisterForm.css';

const RegisterForm = () => {
    return (
        <div className="RegisterForm">
            <h2>Register</h2>
            <InputWithName name="Name"/>
            <InputWithName name="Email"/>
            <InputWithName name="Password"/>
            <InputWithName name="Image"/>
            <Button text="Create account"/>
        </div>
    );
};

export default RegisterForm;