
export const getAuthUser = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    if(token == null){
        return null;
    }else{
        return {token, role, userId};
    }
}

export const isAuthenticated = () => {
    const token = localStorage.getItem("token");
    return (token != null);
}

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
}

export const isStudent = () => {
    const role = localStorage.getItem("role");
    return (role==="STUDENT");
}

export const isTutor = () => {
    const role = localStorage.getItem("role");
    return (role === "TUTOR");
}