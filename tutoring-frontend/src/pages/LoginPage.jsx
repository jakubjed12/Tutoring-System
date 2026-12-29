import { useState } from "react";
import { login } from "../services/authService.js";
import { useNavigate } from "react-router-dom";
import './LoginPage.css';
import logo from '../assets/logo-tutoring.png'
import Toast from "../components/Toast.jsx"

function LoginPage(){
    const [ email, setEmail ] = useState("");
    const [ password, setPassword] = useState("");
    const [err, setErr] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try{
            const data = await login(email, password);
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);                                                                                                                
            localStorage.setItem("userId", data.id);  
            localStorage.setItem("firstName", data.firstName);
            localStorage.setItem("lastName", data.lastName);
            if(data.role==="STUDENT") {
                navigate("/student");
            }else{
                navigate("/tutor");
            }
           
        }catch (err){
            setErr("Nieprawidłowy email lub hasło")
        }   
    }
    return(
        <div className="login-page">
        <img class="logo-login" src = {logo} />
        <div className="login-inputs">
            <input type="email" 
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />
            <input type="password"
            placeholder="Hasło"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
        </div>
            <div className="buttons">
            <button className="login-button" onClick={handleLogin}>Zaloguj się</button>
           
            <button className="login-button" onClick={() => navigate("/register")}>Zarejestruj się</button>
            </div>    
            <Toast msg={err} type="error" onClose={() => setErr("")} />
        </div>
    );
}
export default LoginPage;