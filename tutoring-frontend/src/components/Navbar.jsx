import { Link, useNavigate } from "react-router-dom";
import { getAuthUser, logout, isAuthenticated } from "../services/auth";
import './Navbar.css';


function Navbar() {
    const user = getAuthUser();
    const navigate = useNavigate();

    const handleLogOut = () => {
        logout();
        navigate("/login");
    
    }
    return(
        <nav>
            <Link to="/"><h1 style={{textAlign: "center"}}>System korepetycji</h1></Link>
            {isAuthenticated() ? (
                <div>
                <span>Rola: {user?.role}</span>
                <button onClick={handleLogOut}>Wyloguj się</button>
                <Link to="/my-lessons"><h2>Moje lekcje</h2></Link>
                </div>
            ) : (
                <div>
                <Link to="/login"><p style={{textAlign: "right"}}>Logowanie</p></Link>
                <Link to="/register">Rejestracja</Link>
                </div>
            )}
        </nav>
    )
}

export default Navbar;