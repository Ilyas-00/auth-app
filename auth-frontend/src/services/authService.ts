import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  withCredentials: true, 
});

export const authService = {
  login: async (username: string, password: string) => {
    const response = await axiosInstance.post("/api/login", { username, password });
    return response.data.accessToken;
  },

  refreshToken: async () => {
    const response = await axiosInstance.post("/api/refresh");
    return response.data.accessToken;
  },
  logout: async() => {
    await axiosInstance.post("/api/logout"); 
  }
};
