import axiosClient from "./axiosClient";
import axios from "axios";
import { type LoginData, type LoginResponse, type SignupData} from "../utils/types";

export const login = async (data:LoginData): Promise<LoginResponse> => {
    const response = await axiosClient.post('api/auth/login', data);
    return response.data;
};

export const refreshToken = async (refresh: string)=> {
    // Note: This calls the *root* URL, not the client,
    // to avoid a recursive interceptor loop.
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5138';
    const response = await axios.post(`${API_BASE_URL}/users/login/refresh/`, { refresh });
    return response.data; // Returns { access, refresh? }
};

export const signup = async (data:SignupData) => {
    const response = await axiosClient.post('api/auth/register', data)
    return response.data;
};


