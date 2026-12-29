import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { registerStudent, registerTutor } from "../services/authService";
import logo from '../assets/logo-tutoring.png'
import './RegisterPage.css';
import Toast from "../components/Toast.jsx"


const SUBJECTS = [
    { value: "MATEMATYKA", label: "Matematyka" },
    { value: "JĘZYK_ANGIELSKI", label: "Angielski" },
    { value: "HISTORIA", label: "Historia" },
    { value: "FIZYKA", label: "Fizyka" },
    { value: "CHEMIA", label: "Chemia" },
    { value: "BIOLOGIA", label: "Biologia" },
    { value: "JĘZYK_POLSKI", label: "Język polski" },
    { value: "GEOGRAFIA", label: "Geografia" },
];

function RegisterPage(){
    const navigate = useNavigate();
    const [role, setRole] = useState("");
    const [form, setForm] = useState({});
    const[err, setErr] = useState("");
    
    const handleRegister = async (e) => {
        e.preventDefault();
        try{
            if(role == "STUDENT"){
                await registerStudent(form);
            }else{
                await registerTutor(form);
            }
            navigate("/login")
        }catch (err){
            setErr("Nie udało się zarejestrować")
        }
    }

    const handleCancel = () => {
        navigate("/login")
    }

    const handleRoleChange = (newRole) => {
        setRole(newRole);
        setForm({});
        setErr("")
    }

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    }

    const toggleSubject = (subjectValue) => {
        setForm((prev) => {
            const current = prev.subjects || [];
            const updated = current.includes(subjectValue)
                ? current.filter((s) => s !== subjectValue)
                : [...current, subjectValue];
            return { ...prev, subjects: updated };
        });
    };

    return(
        <div className="register-page">
            <img className="logo-register" src={logo} />
            
            <div className="role-switch">
                <button 
                type="button" 
                className={role === "TUTOR" ? "active" : ""}
                onClick={()=>handleRoleChange("TUTOR")}>
                    Tutor</button>
                <button 
                type="button" 
                className={role === "STUDENT" ? "active" : ""}
                onClick={()=>handleRoleChange("STUDENT")}>
                    Student</button>
            </div>
        {role && (
            <div className="register-form">
            
            {role && (
                <form onSubmit={handleRegister}>
                    <input type="email" name="email" placeholder="Email" onChange={handleChange} value={form.email || ""} required />
                    <input type="text" name="firstName" placeholder="Imie" onChange={handleChange} value={form.firstName || ""} required />
                    <input type="text" name="lastName" placeholder="Nazwisko" onChange={handleChange} value={form.lastName || ""} required />
                    <input type="password" name="password" placeholder="Hasło" onChange={handleChange} value={form.password || ""} required />

                    {role === "STUDENT" && (
                        <>
                            <input type="text" name="educationLevel" placeholder="Poziom wykształcenia" onChange={handleChange} value={form.educationLevel || ""} />
                        </>
                    )
                    }
                        {role === "TUTOR" && (
                        <>
                            <div className="subjects-list">
                                <p className="subject-info">Wybierz przedmiot:</p>
                                {SUBJECTS.map((sub) => {
                                    const isSelected = (form.subjects || []).includes(sub.value);
                                    return (
                                        <button
                                            key={sub.value}
                                            type="button"
                                            className={`subject-chip-register ${isSelected ? "active" : ""}`}
                                            onClick={() => toggleSubject(sub.value)}
                                        >
                                            {sub.label}
                                        </button>
                                    );
                                })}
                            </div>
                            <input type="number" name="hourlyRate" placeholder="Stawka godzinowa" onChange={handleChange} value={form.hourlyRate || ""} required/>
                        </>
                    )
                    }
                    <div className="form-buttons">
                    <button type="submit" className="register-button">Zarejestruj się</button>
                    <button type="button" className="cancel-button-register" onClick={handleCancel}>Anuluj</button>
                    </div>
                </form>
            )}
            </div>)}
            <Toast msg={err} type="error" onClose={() => setErr("")} />
        </div>
    )

}
export default RegisterPage;