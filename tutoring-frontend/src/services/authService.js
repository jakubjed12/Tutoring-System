import api from "./api";

export const login = async (email, password) => {
    const response = await api.post("/api/auth/login", { email, password });
    return response.data;
}

export const registerStudent = async (data) => {
    const response = await api.post("/api/students")
    return response.data;
}

export const registerTutor = async (data) => {
    const response = await api.post("/api/tutors")
    return response.data;
}