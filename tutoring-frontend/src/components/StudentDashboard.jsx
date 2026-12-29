import { useState, useEffect } from "react";
import { getTutors } from "../services/tutorService";
import { getAuthUser } from "../services/auth";
import { createLesson } from "../services/lessonService";
import "react-calendar/dist/Calendar.css";
import Calendar from "react-calendar";
import "../components/StudentDashboard.css"
import { Link } from "react-router-dom";
import { getLessonByStudent } from "../services/lessonService";
import Toast from "./Toast";


function StudentDashboard(){
    const [tutors, setTutors] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState("");
    const [loading, setLoading] = useState();
    const [selectedTutor, setSelectedTutor] = useState(null);
    const [form, setForm] = useState({});
    const [lessons, setLessons] = useState([]);
    const [msg, setMsg] = useState("");

    useEffect(() => {
        getTutors().then((data) => {
            setTutors(data);
        })
    }, []);
    
    useEffect(() => {
        const user = getAuthUser();
        if(user?.userId){
            getLessonByStudent(user.userId).then(setLessons)
        }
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
            getLessonByStudent(user.userId).then(setLessons);
            setMsg("Rezerwacja powiodła się!");                                                                                                             
            setSelectedTutor(null);                                                                                                                         
            setForm({});    
        }catch (err){
            setMsg("Dokonanie rezerwacji się nie udało");
        }
    }

    const hasLessonOnDate = (date) =>
        lessons.some((lesson) => lesson.status !== "CANCELLED" && new Date(lesson.startTime).toDateString() == date.toDateString()
    );


    return(       
        <div className="student-dashboard">
            <select className="subject-filter" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>                                                                   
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
            <div className="dashboard-layout">        
                <div className="lessons-form">                         
                    {filterTutors.map((tutor) => (
                        <div key={tutor.id} className="lessons-card">
                            <div className="lessons-form-text">
                            <h3>{tutor.firstName} {tutor.lastName}</h3>
                            <p>Email: {tutor.email}</p>
                            <p>Przedmioty: {tutor.subjects?.join(", ")}</p>
                            <p>Stawka: {tutor.hourlyRate} zł/h</p>
                            </div>
                            <div className="buttonbox">
                                <button onClick={() => setSelectedTutor(tutor)}>Zarezerwuj lekcję</button>
                            </div>
                        </div>
                    ))}
                </div>
                <aside className="calendar-sidebar">
                    <h2>Twoje lekcje</h2>
                    <Calendar tileContent={({date, view}) => 
                        view === "month" && hasLessonOnDate(date) ? (<span className="lesson-dot" />) : null
                    }
                />
                    <Link to="/my-lessons" className="my-lessons-btn">Przejdz do lekcji</Link>
                </aside>
            </div>
            {selectedTutor && (
                <div className="modal-overlay" onClick={() => setSelectedTutor(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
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
                             <input type="number" name="durationMin" placeholder="Czas trwania (min)" onChange={handleChange} value={form.durationMin || ""} required/>
                            <h4>Koszt: {form.durationMin ? (selectedTutor.hourlyRate * (form.durationMin / 60)).toFixed(2) : 0} zł</h4>
                            <div className="modal-content-button">
                            <button type="submit">Zatwierdź rezerwację</button>
                            <button type="button" onClick={() => setSelectedTutor(null)}>Anuluj</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <Toast msg={msg} type="success" onClose={() => setMsg("")} />
            </div>)
}

export default StudentDashboard;