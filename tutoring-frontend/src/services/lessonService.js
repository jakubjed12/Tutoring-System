import api from "./api";

export const createLesson = async(data) => {
    const response = await api.post("/api/lesson", data);
    return response.data;
}

export const getLessonByStudent = async(studentId) => {
    const response = await api.get(`/api/lesson/student/${studentId}`);
    return response.data;
}

export const getLessonByTutor = async(tutorId) => {
    const response = await api.get(`/api/lesson/tutor/${tutorId}`);
    return response.data;
}

export const updateLessonStatus = async(lessonId, status) => {
    const response = await api.patch(`/api/lesson/${lessonId}/status?status=${status}`);
    return response.data;
}