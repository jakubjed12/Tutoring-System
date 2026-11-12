import { useNavigate } from "react-router-dom";
import { getAuthUser, logout } from "../services/auth";
import StudentDashboard from "../components/StudentDashboard";
import TutorDashboard from "../components/TutorDashboard";

function DashboardPage(){
    const navigate = useNavigate();

    const user = getAuthUser();

    const handleLogOut = async () => {
        logout();
        navigate("/login")
    }
    return(
        <div>
        <p>WITAJ! Twoja rola to: {user?.role}</p>
        <button onClick={handleLogOut}>Wyloguj się</button>
        {user?.role === "STUDENT" && <StudentDashboard />}
        {user?.role === "TUTOR" && <TutorDashboard />}
        </div>
    )
}
export default DashboardPage;