import api from "./api";

export const getTutors = async () => {
    const response = await api.get("/api/tutors");
    return response.data;
}

export const getTutorById = async (id) => {                                                                                                       
        const response = await api.get(`/api/tutors/${id}`);                                                                                          
        return response.data;                                                                                                                         
};       

export const updateTutor = async (id, data) => {                                                                                                    
    const response = await api.put(`/api/tutors/${id}`, data);                                                                                      
    return response.data;                                                                                                                             
};                                                                                                                                                    
                                                                                                                                                          
export const deleteTutor = async (id) => {                                                                                                          
    await api.delete(`/api/tutors/${id}`);                                                                                                          
};      