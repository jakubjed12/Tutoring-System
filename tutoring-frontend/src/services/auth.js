
export const getAuthUser = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");
    const firstName = localStorage.getItem("firstName");
    const lastName = localStorage.getItem("lastName");

    if(token == null){
        return null;
    }else{
        return {token, role, userId, firstName, lastName};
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
    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
}

export const isStudent = () => {
    const role = localStorage.getItem("role");
    return (role==="STUDENT");
}

export const isTutor = () => {
    const role = localStorage.getItem("role");
    return (role === "TUTOR");
}