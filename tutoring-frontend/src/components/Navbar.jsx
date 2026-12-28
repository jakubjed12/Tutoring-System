import { Link, useNavigate } from "react-router-dom";
import { getAuthUser, logout, isAuthenticated } from "../services/auth";
import './Navbar.css';
import logo from '../assets/logo-tutoring.png'
import avatar from '../assets/avatar.png'
import UserMenu from "./UserMenu.jsx";

function Navbar() {
    const user = getAuthUser();
    const navigate = useNavigate();


    const handleLogOut = () => {
        logout();
        navigate("/login");
    
    }
    return(
        <div className="nav-bar-main-div">
            <div className="logo-box">
                <img class="logo-nav-bar" src={logo}/>
            </div>
            <div className="avatar-box">
                <UserMenu firstName={user.firstName}
                    lastName={user.lastName}
                    avatarSrc={avatar}
                    role={user.role}
                    onLogout={() => handleLogOut()}
                />
            </div>
        </div>
    )
}

export default Navbar;