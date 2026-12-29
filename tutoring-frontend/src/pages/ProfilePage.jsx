import { Link } from "react-router-dom";
import avatar from '../assets/avatar.png'
import './ProfilePage.css';
import { getAuthUser } from "../services/auth";
import { getStudentById } from "../services/studentService";
import { getTutorById } from "../services/tutorService";
import { useState, useEffect } from "react";           
import Toast from "../components/Toast";

function ProfilePage(){
    const [profile, setProfile] = useState(null);
    const user = getAuthUser();
    const [err, setErr] = useState("")

    useEffect(() => {                                                                                                                                 
    if (!user?.userId) return;                                                                                                                    
                                                                                                                                                          
        if (user.role === "STUDENT") {                                                                                                                
            getStudentById(user.userId).then(setProfile).catch(() => setErr("Nie udało sie pobrać profilu"));                                                                                             
        } else if (user.role === "TUTOR") {                                                                                                           
            getTutorById(user.userId).then(setProfile).catch(() => setErr("Nie udało sie pobrać profilu"));                                                                                               
        }                                                                                                                                             
    }, []);       
    return(
        <div className="profile-page-box">
            <h3>Twój profil</h3>
            
            <div className="profile-box">
                <div className="name-box">
                    <p className="profile-name"><strong>{user.firstName} {user.lastName}</strong></p>
                    <img className="img-avatar" src={avatar} alt="" />
                </div>

                <div className="profile-details">
                    <div className="profile-details-content">
                        <h3>Imię</h3>
                        <p className="content-design">{user.firstName}</p>
                        <h3>Nazwisko</h3>
                        <p className="content-design">{user.lastName}</p>
                        {profile && user.role === "STUDENT" && (
                            <div>
                                <h3>Wykształcenie</h3>
                                <p className="content-design">{profile.educationLevel   }</p>
                            </div>
                        ) }
                        {profile && user.role==="TUTOR" && (
                            <div>
                                <h3>Nauczane przedmioty</h3>
                             <p className="content-design">{profile.subjects?.join(", ")}</p>
                                <h3>Stawka</h3>
                             <p className="content-design">{profile.hourlyRate}</p>
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="edit-profile-box">
                <Link to="/ustawienia">Edytuj profil</Link>
                </div>

                <Toast msg={err} type="error" onClose={() => setErr("")} />
            </div>
        </div>
        
    );
}
export default ProfilePage;