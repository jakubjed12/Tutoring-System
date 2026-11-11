import { useState } from "react";
import { login } from "../services/authService.js";
import { useNavigate } from "react-router-dom";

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
            navigate("/");
        }catch (err){
            setErr("Nieprawidłowy email lub hasło")
        }   
    }
    return(
        <div style={{   display: "flex", flexDirection: "column", alignItems: "center", gap: "10px"}}>
        <h1>Logowanie</h1>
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
            <button onClick={handleLogin}>Zaloguj się</button>
            {err && <p style={{color:"red"}}>{err}</p>}
            <button onClick={() => navigate("/register")}>Zarejestruj się</button>
        </div>
    );
}
export default LoginPage;