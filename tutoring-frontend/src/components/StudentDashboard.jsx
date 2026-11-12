import { useState, useEffect } from "react";
import { getTutors } from "../services/tutorService";
import { getAuthUser } from "../services/auth";
import { createLesson } from "../services/lessonService";

function StudentDashboard(){
    const [tutors, setTutors] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");
    const [loading, setLoading] = useState();
    const [selectedTutor, setSelectedTutor] = useState(null);
    const [form, setForm] = useState({});
    const [msg, setMsg] = useState("");

    useEffect(() => {
        getTutors().then((data) => {
            setTutors(data);
        })
    }, []);

    const filterTutors = tutors.filter((tutor) => {
        if(!selectedSubject) return true;
        return tutor.subjects?.includes(selectedSubject);
    })

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    } 

    const handleSubmit = async (e) => {
        e?.preventDefault();
        const user = getAuthUser();
        const calculatedPrice = (selectedTutor.hourlyRate * (form.durationMin / 60)).toFixed(2);
        try{
           await createLesson({
                name: form.name,
                subject: form.subject,
                startTime: form.startTime,    
                durationMin: Number(form.durationMin),                                                                                                      
                tutorId: selectedTutor.id,                                                                                                                  
                studentId: user.userId,                                                                                                                     
                price: calculatedPrice   
           });
            setMsg("Rezerwacja powiodła się!");                                                                                                             
            setSelectedTutor(null);                                                                                                                         
            setForm({});    
        }catch (err){
            setMsg("Dokonanie rezerwacji się nie udało");
        }
    }



    return(        
        <div>
            <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>                                                                   
                <option value="">Wszystkie przedmioty</option>                                                                                                      
                <option value="MATEMATYKA">Matematyka</option>                                                                                                      
                <option value="JĘZYK_ANGIELSKI">Język angielski</option>                                                                                            
                <option value="HISTORIA">Historia</option>                                                                                                          
                <option value="FIZYKA">Fizyka</option>                                                                                                              
                <option value="CHEMIA">Chemia</option>                                                                                                              
                <option value="BIOLOGIA">Biologia</option>                                                                                                          
                <option value="JĘZYK_POLSKI">Język polski</option>                                                                                                  
                <option value="GEOGRAFIA">Geografia</option>                                                                                                        
            </select>                                 
            {filterTutors.map((tutor) => (
                    <div key={tutor.id} style={{border: "1px solid #ccc", margin: "10px", padding: "10px"}}>
                        <h3>{tutor.firstName} {tutor.lastName}</h3>
                        <p>Email: {tutor.email}</p>
                        <p>Przedmioty: {tutor.subjects?.join(", ")}</p>
                        <p>Stawka: {tutor.hourlyRate} zł/h</p>
                        <button onClick={() => setSelectedTutor(tutor)}>Zarezerwuj lekcję</button>
                    </div>
                ))}
            {selectedTutor && (
                <div>
                    <form onSubmit={handleSubmit}>
                    <h2>Rezerwacja lekcji u: {selectedTutor.firstName} {selectedTutor.lastName}</h2>
                    <input type="name" name="name" placeholder="Temat lekcji" onChange={handleChange} value={form.name || ""} required />
                        <select                                                                                                                                                 
                            value={form.subject}                                                                                                                         
                            onChange={(e) => setForm({ ...form, subject: e.target.value })} required
                        >                                                                                                                                                       
                        <option value="">Wybierz przedmiot</option>                                                                                                         
                        {selectedTutor.subjects?.map((sub) => (                                                                                                             
                            <option key={sub} value={sub}>                                                                                                                  
                                {sub}                                                                                                                                       
                            </option>                                                                                                                                       
                        ))}                                                                                                                                                 
                    </select>
                    <input type="datetime-local" name="startTime" placeholder="Godzina startu: " onChange={handleChange} value={form.startTime || ""} required/>
                    <input type="number" name="durationMin" placeholder="Czas trwania" onChange={handleChange} value={form.durationMin || ""} required/>
                    <p>Koszt: {form.durationMin ? (selectedTutor.hourlyRate * (form.durationMin / 60)).toFixed(2) : 0} zł</p>
                    <button type="submit">Zatwierdź rezerwację</button>
                    <button type="button" onClick={() => setSelectedTutor(null)}>Anuluj</button>
                    </form>
                </div>
            )}
            {msg && <p style={{ color: "green" }}>{msg}</p>} 
            </div>)
}

export default StudentDashboard;