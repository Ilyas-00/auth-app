import { useState, useCallback } from "react";
import { categoryService, Category, CreateCategoryRequest } from "@/services/categoryService";

interface UseCategories {
  categories: Category[];
  loading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  addCategory: (name: string) => Promise<void>;
  updateCategory: (id: number, name: string) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;
}

export const useCategories = (): UseCategories => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoryService.fetchAllCategories();
      setCategories(data);
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Erreur lors du chargement";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  const addCategory = useCallback(async (name: string) => {
    try {
      setError(null);
      const request: CreateCategoryRequest = { name };
      const newCategory = await categoryService.createCategory(request);
      setCategories([...categories, newCategory]);
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Erreur lors de la création";
      setError(errorMsg);
      throw err;
    }
  }, [categories]);

  const updateCategory = useCallback(async (id: number, name: string) => {
    try {
      setError(null);
      const request: CreateCategoryRequest = { name };
      const updated = await categoryService.updateCategory(id, request);
      setCategories(categories.map(cat => cat.id === id ? updated : cat));
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Erreur lors de la modification";
      setError(errorMsg);
      throw err;
    }
  }, [categories]);

  const deleteCategory = useCallback(async (id: number) => {
    try {
      setError(null);
      await categoryService.deleteCategory(id);
      setCategories(categories.filter(cat => cat.id !== id));
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || "Erreur lors de la suppression";
      setError(errorMsg);
      throw err;
    }
  }, [categories]);

  return {
    categories,
    loading,
    error,
    fetchCategories,
    addCategory,
    updateCategory,
    deleteCategory,
  };
};