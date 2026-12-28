import { useState, useEffect } from "react";
import { getLessonByTutor, updateLessonStatus } from "../services/lessonService";
import { getAuthUser } from "../services/auth";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import './TutorDashboard.css'

function TutorDashboard(){

    const [lessons, setLessons] = useState([]);
    const [err, setErr] = useState("");
    const user = getAuthUser();
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDayLessons, setSelectedDayLessons] = useState([]);


    useEffect(() => {
        if(user?.userId != null){
        getLessonByTutor(user.userId)
            .then((data) => { setLessons(data); setLoading(false); })
            .catch(() => { setErr("Nie udało się pobrać lekcji"); setLoading(false); });
        }
    }, []);

    useEffect(() => {                                                                                                                                     
        if (!err) return;                                                                                                                         
                                                                                                                                                          
        const timer = setTimeout(() => {                                                                                                                  
            setErr("");                                                                                                                                                                                                                                                                  
        }, 3000);                                                                                                      
                                                                                                                                                          
        return () => clearTimeout(timer);                                                                                                                 
    }, [err]);
    
    const now = new Date();                                                                                                                               
                                                                                                                                                          
    const pendingLessons = lessons                                                                                                                        
        .filter((l) => l.status === "PENDING")                                                                                                            
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));                                                                                   
                                                                                                                                                          
    const upcomingConfirmed = lessons                                                                                                                     
        .filter((l) => l.status === "CONFIRMED" && new Date(l.startTime) >= now)                                                                          
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));                                                                                   
                                                                                                                                                          
    const monthEarnedLessons = lessons.filter((l) => {                                                                                                    
        const d = new Date(l.startTime);                                                                                                                  
        return (                                                                                                                                          
            (l.status === "CONFIRMED" || l.status === "COMPLETED") &&                                                                                     
            d.getMonth() === now.getMonth() &&                                                                                                            
            d.getFullYear() === now.getFullYear()                                                                                                         
        );                                                                                                                                                
    });                                                                                                                                                   
                                                                                                                                                          
    const totalMinutes = monthEarnedLessons.reduce((sum, l) => sum + Number(l.durationMin || 0), 0);                                                      
    const totalIncome = monthEarnedLessons.reduce((sum, l) => sum + Number(l.price || 0), 0);                                                             
                                                                                                                                                          
    const getLessonsForDate = (date) =>                                                                                                                   
        lessons.filter(                                                                                                                                   
            (lesson) => new Date(lesson.startTime).toDateString() === date.toDateString()                                                                 
        );                                                   
    

    const changeStatus = async (lesson, newStatus) => {                                                                                                   
        try {                                                                                                                                             
            await updateLessonStatus(lesson.id, newStatus);                                                                                               
            const updateList = (list) =>                                                                                                                  
                list.map((l) => (l.id === lesson.id ? { ...l, status: newStatus } : l));                                                                  
            setLessons(updateList);                                                                                                                       
            setSelectedDayLessons(updateList);                                                                                                            
        } catch {                                                                                                                                         
            setErr("Nie udało się zmienić statusu");                                                                                                      
        }                                                                                                                                                 
    };       

    return (
        <div className="tutor-dashboard-div">
            <div className="left-side">
                <Calendar 
                    value={currentDate}
                    onChange={setCurrentDate}
                    onClickDay={(clickedDate) => {
                        const dayLessons = getLessonsForDate(clickedDate);
                        setSelectedDayLessons(dayLessons);
                    }}
                    tileContent={({date, view}) => {
                        if(view==='month'){
                            const dayLessons = getLessonsForDate(date);
                            if(dayLessons.length > 0){
                                const hasPending = dayLessons.some((l) => l.status === "PENDING");
                                return <span className={`tutor-lesson-dot ${hasPending ? "pending" : ""}`} />;
                            }
                        }
                        return null;
                    }}
                />
            </div>

            <div className="right-side">
                {err && <p style={{color: "red", margin: 0}}>{err}</p>}
                {loading && <p style={{margin: 0}}>Ładowanie....</p>}
                <div className="tutor-stats-row">
                    <div className="tutor-stat-card">
                        <span className="tutor-stat-label">Nadchodzące: </span>
                        <strong className="tutor-stat-value"> {upcomingConfirmed.length}</strong>
                    </div>
                    <div className="tutor-stat-card">
                        <span className="tutor-stat-label">W tym miesiącu: </span>
                        <strong className="tutor-stat-value">{(totalMinutes/60).toFixed(1)} h</strong>
                    </div>
                    <div className="tutor-stat-card">
                        <span className="tutor-stat-label">Przychód (miesiąc): </span>
                        <strong className="tutor-stat-value">{(totalIncome).toFixed(2)} zł</strong>
                    </div>
                    <div className="tutor-stat-card">
                        <span className="tutor-stat-label">Oczekujące: </span>
                        <strong className="tutor-stat-value">{pendingLessons.length}</strong>
                    </div>
                </div>

            {pendingLessons.length > 0 && (                                                                                                       
                        <section className="tutor-section">                                                                                               
                            <h2>Do akceptacji ({pendingLessons.length})</h2>                                                                              
                            {pendingLessons.map((lesson) => (                                                                                             
                                <div key={lesson.id} className="tutor-lesson-card">                                                                       
                                    <p><strong>{lesson.name}</strong> ({lesson.subject})</p>                                                              
                                    <p><strong>Uczeń:</strong> {lesson.studentSummary?.firstName} {lesson.studentSummary?.lastName}</p>                   
                                    <p><strong>Data:</strong> {new Date(lesson.startTime).toLocaleString()}</p>                                           
                                    <p><strong>Czas:</strong> {lesson.durationMin} min • <strong>Cena:</strong> {lesson.price} zł</p>                     
                                    <div className="tutor-actions">                                                                                       
                                        <button className="accept-lesson" onClick={() => changeStatus(lesson, "CONFIRMED")}>                              
                                            Zaakceptuj                                                                                                    
                                        </button>                                                                                                         
                                        <button className="reject-lesson" onClick={() => changeStatus(lesson, "CANCELLED")}>                              
                                            Odwołaj                                                                                                       
                                        </button>                                                                                                         
                                    </div>                                                                                                                
                                </div>                                                                                                                    
                            ))}                                                                                                                           
                        </section>                                                                                                                        
                    )}                                                                                                                                    
                                                                                                                                                          
                    <section className="tutor-section">                                                                                                   
                        <h2>{selectedDayLessons.length > 0 ? "Lekcje w wybranym dniu" : "Najbliższe potwierdzone"}</h2>                                   
                        {(selectedDayLessons.length > 0 ? selectedDayLessons : upcomingConfirmed.slice(0, 3)).map((lesson) => (                           
                            <div key={lesson.id} className="tutor-lesson-card">                                                                           
                                <p><strong>{lesson.name}</strong> ({lesson.subject})</p>                                                                  
                                <p><strong>Uczeń:</strong> {lesson.studentSummary?.firstName} {lesson.studentSummary?.lastName}</p>                       
                                <p><strong>Data:</strong> {new Date(lesson.startTime).toLocaleString()}</p>                                               
                                <p><strong>Status:</strong> {lesson.status} • <strong>Cena:</strong> {lesson.price} zł</p>                                
                                {lesson.status === "PENDING" && (                                                                                         
                                    <div className="tutor-actions">                                                                                       
                                        <button className="accept-lesson" onClick={() => changeStatus(lesson, "CONFIRMED")}>                              
                                            Zaakceptuj                                                                                                    
                                        </button>                                                                                                         
                                        <button className="reject-lesson" onClick={() => changeStatus(lesson, "CANCELLED")}>                              
                                            Odwołaj                                                                                                       
                                        </button>                                                                                                         
                                    </div>                                                                                                                
                                )}                                                                                                                        
                                {lesson.status === "CONFIRMED" && (                                                                                       
                                    <div className="tutor-actions">                                                                                       
                                        <button className="reject-lesson" onClick={() => changeStatus(lesson, "CANCELLED")}>                              
                                            Odwołaj                                                                                                       
                                        </button>                                                                                                         
                                    </div>                                                                                                                
                                )}                                                                                                                        
                            </div>    
                                                                                                                                    
                        ))}  
                    </section>                         
    
            </div>
        </div>

    );
}
export default TutorDashboard;