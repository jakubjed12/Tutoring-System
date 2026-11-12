import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { registerStudent, registerTutor } from "../services/authService";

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

    const handleRoleChange = (e) => {
        setRole(e.target.value);
        setForm({});
        setErr("")
    }

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    } 

    return(
        <div>
            <h1>Zarejestruj się</h1>
            <select value={role} onChange={handleRoleChange}>
                <option value="">Wybierz rolę</option>
                <option value="STUDENT">Student</option>
                <option value="TUTOR">Tutor</option>
            </select>

            {role && (
                <form onSubmit={handleRegister}>
                    <input type="email" name="email" placeholder="email" onChange={handleChange} value={form.email || ""} required />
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
                           <select
                                multiple
                                value={form.subjects || []}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                         subjects: Array.from(e.target.selectedOptions, (o) => o.value),
                        })
                        }       
>
                                <option value="MATEMATYKA">Matematyka</option>
                                <option value="JĘZYK_ANGIELSKI">Angielski</option>
                                <option value="HISTORIA">Historia</option>
                                <option value="FIZYKA">Fizyka</option>
                                <option value="CHEMIA">Chemia</option>
                                <option value="BIOLOGIA">Biologia</option>
                                <option value="JĘZYK_POLSKI">Język polski</option>
                                <option value="GEOGRAFIA">Geografia</option>
                            </select>
                            <input type="number" name="hourlyRate" placeholder="Stawka godzinowa" onChange={handleChange} value={form.hourlyRate || ""} required/>
                        </>
                    )
                    }
                    <button type="submit">Zarejestruj się</button>
                </form>
            )}
             {err && <p style={{ color: "red" }}>{err}</p>}
        </div>
    )

}
export default RegisterPage;