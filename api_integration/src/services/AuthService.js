
import api from "./api";    

export const loginApi = async (email, password) => {
    try {
        const response = await api.post("/login", {
            email,
            password,
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};


export const registerApi = async (email, password) => {
    try {
        const response = await api.post("/register", {
            email,
            password,
        });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};