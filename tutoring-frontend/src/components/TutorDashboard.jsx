import { useState, useEffect } from "react";
import { getLessonByTutor, updateLessonStatus } from "../services/lessonService";
import { getAuthUser } from "../services/auth";

function TutorDashboard(){

    const [lessons, setLessons] = useState([]);
    const [err, setErr] = useState("");
    const user = getAuthUser();

    useEffect(() => {
        getLessonByTutor(user.userId)
            .then((data) => setLessons(data))
            .catch(() => setErr("Nie udało się pobrać lekcji"));
    }, []);

    const changeStatus = async (lesson, newStatus) => {
        try {
            await updateLessonStatus(lesson.id, newStatus);
            setLessons(lessons.map((l) =>
                l.id === lesson.id ? { ...l, status: newStatus } : l
            ));
        } catch (err) {
            setErr("Nie udało się zmienić statusu");
        }
    };

    return (
        <div>
            {err && <p style={{color: "red"}}>{err}</p>}
            {lessons.map((lesson) => (
                <div key={lesson.id} style={{border:"1px solid black", padding: "15px", marginTop:"20px"}}>
                    <p><strong>Temat:</strong> {lesson.name}</p>
                    <p><strong>Przedmiot: </strong>{lesson.subject}</p>
                    <p><strong>Student:</strong> {lesson.studentSummary?.firstName} {lesson.studentSummary?.lastName}</p>
                    <p><strong>Data: </strong>{new Date(lesson.startTime).toLocaleString()}</p>
                    <p><strong>Czas trwania:</strong> {lesson.durationMin}</p>
                    <p><strong>Cena: </strong> {lesson.price} zł</p>
                    <p><strong>Status: </strong> {lesson.status}</p>
                    {lesson.status === "PENDING" && (
                        <>
                            <button onClick={() => changeStatus(lesson, "CONFIRMED")}>Zaakceptuj lekcje</button>
                            <button onClick={() => changeStatus(lesson, "CANCELLED")}>Odwołaj lekcje</button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}
export default TutorDashboard;