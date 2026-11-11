import api from "./api";

export const getTutors = async () => {
    const response = await api.get("/api/tutors");
    return response.data;
}
