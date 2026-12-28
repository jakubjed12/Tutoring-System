import { useState, useEffect } from "react";                                                                                                          
import { getAuthUser } from "../services/auth";                                                                                                       
import { getStudentById, updateStudent } from "../services/studentService";                                                                                          
import { getTutorById, updateTutor } from "../services/tutorService";  
import "../pages/SettingsPage.css";

function SettingsPage(){

    const [form, setForm] = useState({});
    const user = getAuthUser();
    const [err, setErr] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [repeatedPassword, setRepeatedPassword] = useState("");
    const [msg, setMsg] = useState("")

    const handleUpdate = async (e) => {
        e.preventDefault();
        try{
            if (user.role === "STUDENT"){
                await updateStudent(user.userId, form)
            }else{
                await updateTutor(user.userId, form)
            }
            localStorage.setItem("firstName", form.firstName)
            localStorage.setItem("lastName", form.lastName)
            setMsg("Profil został zaktualizowany");
     
        }catch(err){
            setErr("Nie udało się zaktualizować profilu");
        }
    }

    useEffect(() => {                                                                                                                                     
        if (!err && !msg) return;                                                                                                                         
                                                                                                                                                          
        const timer = setTimeout(() => {                                                                                                                  
            setErr("");                                                                                                                                   
            setMsg("");                                                                                                                                   
        }, 3000);                                                                                                      
                                                                                                                                                          
        return () => clearTimeout(timer);                                                                                                                 
    }, [err, msg]);         

     const SUBJECTS = [                                                                                                                                    
        { value: "MATEMATYKA", label: "Matematyka" },                                                                                                     
        { value: "JĘZYK_POLSKI", label: "Język polski" },                                                                                                 
        { value: "JĘZYK_ANGIELSKI", label: "Język angielski" },                                                                                           
        { value: "HISTORIA", label: "Historia" },                                                                                                         
        { value: "BIOLOGIA", label: "Biologia" },                                                                                                         
        { value: "GEOGRAFIA", label: "Geografia" },                                                                                                       
        { value: "FIZYKA", label: "Fizyka" },                                                                                                             
        { value: "CHEMIA", label: "Chemia" },                                                                                                             
    ];                

     useEffect(() => {                                                                                                                                 
        if (!user?.userId) return;                                                                                                                    
                                                                                                                                                              
            if (user.role === "STUDENT") {                                                                                                                
                getStudentById(user.userId).then(setForm);                                                                                             
            } else if (user.role === "TUTOR") {                                                                                                           
                getTutorById(user.userId).then(setForm);                                                                                               
            }                                                                                                                                             
        }, []);       
    
     const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    } 

    const handlePasswordChange = async (e) => {                                                                                                           
        e.preventDefault();                                                                                                                               
        if (newPassword.length < 6) {                                                                                                                     
            setErr("Hasło jest za krótkie");                                                                                                              
            return;                                                                                                                                       
        }                                                                                                                                                 
        if (newPassword !== repeatedPassword) {                                                                                                           
            setErr("Hasła nie są takie same");                                                                                                            
            return;                                                                                                                                       
        }                                                                                                                                                 
        try {                                                                                                                                             
            const payload = { ...form, password: newPassword };                                                                                           
            if (user.role === "STUDENT") {                                                                                                                
                await updateStudent(user.userId, payload);                                                                                                
            } else {                                                                                                                                      
                await updateTutor(user.userId, payload);                                                                                                  
            }                                                                                                                                             
            setNewPassword("");                                                                                                                           
            setRepeatedPassword("");                                                                                                                      
            setErr("");        
            setMsg("Hasło zostało zmienione")                                                                                                                           
        } catch {                                                                                                                                         
            setErr("Nie udało się zmienić hasła");                                                                                                        
        }                                                                                                                                                 
    };    

    const toggleSubject = (sub) => {                                                                                                                      
        const current = form.subjects || [];                                                                                                              
        const updated = current.includes(sub)                                                                                                             
            ? current.filter((s) => s !== sub)                                                                                                            
            : [...current, sub];                                                                                                                          
        setForm({ ...form, subjects: updated });                                                                                                          
    };          
    
    
    return(
        <div className="settings-box">
            <h3>Ustawienia</h3>
            <form className="settings-form" onSubmit={handleUpdate}>
                <input className="settings-form-content" name="email" placeholder="Email" 
                value={form.email || ""} onChange={handleChange} disabled/>
                <input className="settings-form-content" name="firstName" placeholder="Imię" 
                value={form.firstName || ""} onChange={handleChange} />
                <input className="settings-form-content" name="lastName" placeholder="Nazwisko" 
                value={form.lastName || ""} onChange={handleChange} />
                
                {user.role === "STUDENT" && (
                    <input className="settings-form-content" name="educationLevel" placeholder="Poziom wykształcenia" 
                value={form.educationLevel || ""} onChange={handleChange} />
                ) }
                {user.role==="TUTOR" && (
                    <div className="tutor-fields">
                        <input className="settings-form-content" name="hourlyRate" placeholder="Stawka" 
                        value={form.hourlyRate || ""} onChange={handleChange} />
                        <div className="subjects-grid">
                            {SUBJECTS.map((sub) => {
                                const isSelected = (form.subjects || []).includes(sub.value);
                                return (
                                    <button
                                        key={sub.value}
                                        type="button"
                                        className={`subject-chip ${isSelected ? "active" : ""}`}
                                        onClick={() => toggleSubject(sub.value)}
                                    >
                                        {sub.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
                <button className="submit-form-button" type="submit">Zapisz zmiany</button>
            </form>

            <form className="password-change-form" onSubmit={handlePasswordChange}>
                <h3>Zmień hasło</h3>
                 <input className="settings-form-content" type="password" name="newPassword" placeholder="Hasło" 
                value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                 <input className="settings-form-content" type="password" name="repeatedPassword" placeholder="Powtórzone hasło" 
                value={repeatedPassword} onChange={(e) => setRepeatedPassword(e.target.value)} />
                <button className="submit-form-button" type="submit">Zmień hasło</button>
            </form>
            {err && <p>{err}</p>}
            {msg && <p>{msg}</p>}
        </div>
    )
}

export default SettingsPage;