import DeleteConfirmDialog from "@/components/DeleteConfirmDialog";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  withCredentials: true, 
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export interface Category {
  id: number;
  name: string;
}

export interface CreateCategoryRequest {
  name: string;
}

export const categoryService = {
  fetchAllCategories: async (): Promise<Category[]> => {
    const response = await axiosInstance.get("/api/categories");
    return response.data;
  },

  getCategoryById: async (id: number): Promise<Category> => {
    const response = await axiosInstance.get(`/api/categories/${id}`);
    return response.data;
  },

  createCategory: async (request: CreateCategoryRequest): Promise<Category> => {
    const response = await axiosInstance.post("/api/categories", request);
    return response.data;
  },

  updateCategory: async (id: number, request: CreateCategoryRequest): Promise<Category> => {
    const response = await axiosInstance.put(`/api/categories/${id}`, request);
    return response.data;
  },

  deleteCategory: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/api/categories/${id}`);
  },

};

