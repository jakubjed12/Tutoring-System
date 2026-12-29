import { useState, useEffect } from "react";
import { getAuthUser } from "../services/auth";
import { getLessonByStudent } from "../services/lessonService";
import { updateLessonStatus } from "../services/lessonService";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../pages/StudentLessonsPage.css';
import Toast from "../components/Toast";

function StudentLessonsPage(){

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedLesson, setSelectedLesson] = useState([]);
    const now = new Date();

    const upcomingLessons = lessons.filter((l) => l.status !== "CANCELLED" 
        && new Date(l.startTime) >= now).sort((a,b) => new Date(a.startTime) - new Date(b.startTime))

    const thisMonthLessons = lessons.filter((l) => {
        const d = new Date(l.startTime);
        return(
            l.status !== "CANCELLED" && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
        );
    })

    const totalMinutes = thisMonthLessons.reduce((sum, l) => sum + Number(l.durationMin || 0), 0);
    const totalPrice = thisMonthLessons.reduce((sum, l) => sum + Number(l.price || 0), 0);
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

    const cancelLesson = async (lesson) => {
        try {
            await updateLessonStatus(lesson.id, "CANCELLED");
            setSelectedLesson(selectedLesson.map((l) =>
                l.id === lesson.id ? { ...l, status: "CANCELLED" } : l
            ));
            setLessons(lessons.map((l) =>
                    l.id === lesson.id ? { ...l, status: "CANCELLED" } : l
                )
            );
        } catch (err) {
            setErr("Nie udało się zmienić statusu");
        }
    };

    return (
    <div className="lessons-page-div">
        <div className="calendar-box">
        <h1>Kalendarz</h1>
        {loading && <h2>Ładowanie lekcji...</h2>}
        <Toast msg={err} type="error" onClose={() => setErr("")} />

        <Calendar 
            value={currentDate}
            onChange={setCurrentDate}
            onClickDay={(clickedDate) => {
                const dayLessons = getLessonsForDate(clickedDate);
                setSelectedLesson(dayLessons);
            }}
            tileContent={({date, view}) => {
                if(view==='month'){
                    const dayLessons = getLessonsForDate(date);
                    if(dayLessons.length > 0){
                        return <span className="lesson-dot" />
                    }
                }
                return null;
            }
            }
        />
        </div>
        <div className="lessons-right-panel">
            <div className="stats-row">
                <div className="stat-card">
                    <span className="stat-label">Nadchodzące: </span>
                    <strong className="stat-value"> {upcomingLessons.length}</strong>
                </div>
                <div className="stat-card">
                    <span className="stat-label">W tym miesiącu: </span>
                    <strong className="stat-value">{(totalMinutes/60).toFixed(1)} h</strong>
                </div>
                 <div className="stat-card">
                    <span className="stat-label">Koszt (miesiąc): </span>
                    <strong className="stat-value">{(totalPrice).toFixed(2)} zł</strong>
                </div>

            </div>
        {selectedLesson.length > 0 ? (selectedLesson.map((lesson) => 
            <div className="details-card" key={lesson.id}>
                <p><strong>Temat:</strong> {lesson.name}</p>
                <p><strong>Przedmiot: </strong>{lesson.subject}</p>
                <p><strong>Korepetytor:</strong> {lesson.tutorSummary?.firstName} {lesson.tutorSummary?.lastName}</p>
                <p><strong>Data: </strong>{new Date(lesson.startTime).toLocaleString()}</p>
                <p><strong>Czas trwania:</strong> {lesson.durationMin}</p>
                <p><strong>Cena: </strong> {lesson.price} zł</p>
                <p><strong>Status: </strong> {lesson.status}</p>
                {lesson.status!=="CANCELLED" && <button className="cancel-button" onClick={() => cancelLesson(lesson)}>Odwołaj lekcje</button>}
            </div>
        )) : (
            <div className="upcoming-box">
                <h3>Najbliższe lekcje</h3>
                {upcomingLessons.length > 0 ? (
                    upcomingLessons.slice(0, 3).map((lesson) => (
                        <div className="details-card" key={lesson.id}>
                            <p><strong>{lesson.name}</strong> ({lesson.subject})</p>
                            <p>{new Date(lesson.startTime).toLocaleString()}</p>
                            <p>{lesson.tutorSummary?.firstName} {lesson.tutorSummary?.lastName}</p>
                        </div>
                    ))
                ) : (
                    <p>Brak nadchodzących lekcji. Wybierz dzień w kalendarzu.</p>
                )}
            </div>
        )}
        </div>
    </div>
    );
}

export default StudentLessonsPage;