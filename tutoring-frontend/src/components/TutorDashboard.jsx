import { useState, useEffect } from "react";
import { getLessonByTutor, updateLessonStatus } from "../services/lessonService";
import { getAuthUser } from "../services/auth";
import logo from '../assets/logo-tutoring.png'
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
                <div key={lesson.id} class="lesson-box">
                    <p class="student-name-list"><strong>Student:</strong> {lesson.studentSummary?.firstName} {lesson.studentSummary?.lastName}</p>
                    <p class="lesson-date-list"><strong>Data: </strong>{new Date(lesson.startTime).toLocaleString()}</p>
                    {lesson.status === "PENDING" && (
                        <>
                            <button class="accept-lesson" onClick={() => changeStatus(lesson, "CONFIRMED")}>Zaakceptuj lekcje</button>
                            <button class="reject-lesson" onClick={() => changeStatus(lesson, "CANCELLED")}>Odwołaj lekcje</button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}
export default TutorDashboard;