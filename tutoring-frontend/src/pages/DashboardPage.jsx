import { useNavigate } from "react-router-dom";

function DashboardPage(){
    const navigate = useNavigate();

    const handleLogOut = async () => {
        localStorage.removeItem("token");
        navigate("/login")
    }
    return(
        <button onClick={handleLogOut}>Wyloguj się</button>
    )
}
export default DashboardPage;