import { Link, useNavigate } from "react-router-dom";
import { getAuthUser, logout, isAuthenticated } from "../services/auth";
import './Navbar.css';
import logo from '../assets/logo-tutoring.png'
import avatar from '../assets/avatar.png'

function Navbar() {
    const user = getAuthUser();
    const navigate = useNavigate();


    const handleLogOut = () => {
        logout();
        navigate("/login");
    
    }
    return(
        <div>
            <img class="logo-nav-bar" src={logo}/>
            <p className="nav-name"><strong>{user?.firstName} {user?.lastName}</strong></p>
            <img class="avatar-nav-bar" src={avatar} />
        </div>
    )
}

export default Navbar;