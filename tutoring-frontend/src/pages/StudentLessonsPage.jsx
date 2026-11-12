import { useState, useEffect } from "react";
import { getAuthUser } from "../services/auth";
import { getLessonByStudent } from "../services/lessonService";
import { updateLessonStatus } from "../services/lessonService";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

function StudentLessonsPage(){

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedLesson, setSelectedLesson] = useState(null);

    useEffect(() => {
        const user = getAuthUser();
        if(user?.userId){
            getLessonByStudent(user.userId).then(
                data => {setLessons(data); setLoading(false)}).catch( err => {
                    setErr("Nie udało się pobrać lekcji studenta"); setLoading(false)});
        }
    }, [])

    const getLessonsForDate = (date) => {
        return lessons.filter((lesson) => {
            const lessonDate = new Date(lesson.startTime);
            return lessonDate.toDateString() === date.toDateString();
        })
    }
 const cancelLesson = async (selectedLesson) => {
    try {
        await updateLessonStatus(selectedLesson.id, "CANCELLED");

        setSelectedLesson({ ...selectedLesson, status: "CANCELLED" });

        setLessons(
            lessons.map((lesson) =>
                lesson.id === selectedLesson.id
                    ? { ...lesson, status: "CANCELLED" }
                    : lesson
            )
        );
    } catch (err) {
        setErr("Nie udało się zmienić statusu");
    }
};

    return (
    <div>
        <h1>Moje lekcje</h1>
        {loading && <h2>Ładowanie lekcji...</h2>}
        {err && <p style={{color: "red"}}>{err}</p>}

        <Calendar 
            value={currentDate}
            onChange={setCurrentDate}
            onClickDay={(clickedDate) => {
                const dayLessons = getLessonsForDate(clickedDate);
                setSelectedLesson(dayLessons.length > 0 ? dayLessons[0] : null);
            }}
            tileContent={({date, view}) => {
                if(view==='month'){
                    const dayLessons = getLessonsForDate(date);
                    if(dayLessons.length > 0){
                        return <span style={{color:"blue", display:"block", fontSize:"18px"}}>•</span>
                    }
                }
                return null;
            }
            }
        />
        {selectedLesson ? (
            <div style={{border:"1px solid black", padding: "15px", marginTop:"20px"}}>
                <p><strong>Temat:</strong> {selectedLesson.name}</p>
                <p><strong>Przedmiot: </strong>{selectedLesson.subject}</p>
                <p><strong>Korepetytor:</strong> {selectedLesson.tutorSummary?.firstName} {selectedLesson.tutorSummary?.lastName}</p>
                <p><strong>Data: </strong>{new Date(selectedLesson.startTime).toLocaleString()}</p>
                <p><strong>Czas trwania:</strong> {selectedLesson.durationMin}</p>
                <p><strong>Cena: </strong> {selectedLesson.price} zł</p>
                <p><strong>Status: </strong> {selectedLesson.status}</p>
                {selectedLesson.status!=="CANCELLED" && <button onClick={() => cancelLesson(selectedLesson)}>Odwołaj lekcje</button>}
            </div>
        ) : (
            <p>Wybierz dzień z kropką w kalendarzu, aby zobaczyć szczegóły</p>
        )}
    </div>
    );
}

export default StudentLessonsPage;