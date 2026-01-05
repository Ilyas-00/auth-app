"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useCategories } from "@/hooks/useCategories";
import { Category } from "@/services/categoryService";
import CategoriesTable from "@/components/CategoriesTable";
import CategoryModal from "@/components/CategoryModal";
import DeleteConfirmDialog from "@/components/DeleteConfirmDialog";
import { Box, Button, Typography, Alert, CircularProgress, Container } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function Dashboard() {
  const { token, loading: authLoading, isAuthenticated } = useAuth();
  const { categories, loading, error, fetchCategories, addCategory, updateCategory, deleteCategory } = useCategories();

  // États pour les modales
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<{ id: number; name: string } | null>(null);
  const [operationLoading, setOperationLoading] = useState(false);

  // Charger les catégories quand on est authentifié
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      console.log("Utilisateur authentifié, chargement des catégories");
      fetchCategories();
    }
  }, [authLoading, isAuthenticated, fetchCategories]);

  if (authLoading) {
    return (
      <Container sx={{ padding: 3, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ marginTop: 2 }}>Chargement de la session...</Typography>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container sx={{ padding: 3 }}>
        <Alert severity="error">
          Vous n'êtes pas authentifié. Veuillez vous <a href="/login">reconnecter</a>.
        </Alert>
      </Container>
    );
  }

  // Handlers
  const handleOpenCreateModal = () => {
    setSelectedCategory(null);
    setIsCreateModalOpen(true);
  };

  const handleSaveCreate = async (name: string) => {
    try {
      setOperationLoading(true);
      await addCategory(name);
      setIsCreateModalOpen(false);
    } finally {
      setOperationLoading(false);
    }
  };

  const handleOpenEditModal = (category: Category) => {
    setSelectedCategory(category);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (name: string) => {
    if (selectedCategory) {
      try {
        setOperationLoading(true);
        await updateCategory(selectedCategory.id, name);
        setIsEditModalOpen(false);
        setSelectedCategory(null);
      } finally {
        setOperationLoading(false);
      }
    }
  };

  const handleOpenDeleteConfirm = (id: number, name: string) => {
    setCategoryToDelete({ id, name });
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (categoryToDelete) {
      try {
        setOperationLoading(true);
        await deleteCategory(categoryToDelete.id);
        setDeleteConfirmOpen(false);
        setCategoryToDelete(null);
      } finally {
        setOperationLoading(false);
      }
    }
  };

  return (
    <Container sx={{ padding: 3 }}>
      {/* En-tête */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
        <Typography variant="h4"> Dashboard - Gestion des Catégories</Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={handleOpenCreateModal}
          disabled={operationLoading || loading}
        >
          Ajouter une catégorie
        </Button>
      </Box>

      {/* Erreur */}
      {error && <Alert severity="error" sx={{ marginBottom: 2 }}>❌ {error}</Alert>}

      {/* Chargement */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* Titre et compte */}
          <Typography variant="h6" sx={{ marginBottom: 2 }}>
            Catégories ({categories.length})
          </Typography>

          {/* Tableau */}
          <CategoriesTable
            categories={categories}
            onEdit={handleOpenEditModal}
            onDelete={handleOpenDeleteConfirm}
          />
        </>
      )}

      {/* Token JWT (debug) */}
      <Box sx={{ marginTop: 4 }}>
        <Typography variant="h6"> Token JWT :</Typography>
        <pre
          style={{
            background: "#f5f5f5",
            padding: "10px",
            overflow: "auto",
            borderRadius: "4px",
            maxHeight: "150px",
            fontSize: "12px",
          }}
        >
          {token ? token.substring(0, 100) + "..." : "Aucun token"}
        </pre>
      </Box>

      {/* Modales */}
      <CategoryModal
        open={isCreateModalOpen}
        isEditing={false}
        onClose={() => setIsCreateModalOpen(false)}
        onSave={handleSaveCreate}
      />

      <CategoryModal
        open={isEditModalOpen}
        isEditing={true}
        initialName={selectedCategory?.name || ""}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedCategory(null);
        }}
        onSave={handleSaveEdit}
      />

      <DeleteConfirmDialog
        open={deleteConfirmOpen}
        categoryName={categoryToDelete?.name || ""}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteConfirmOpen(false);
          setCategoryToDelete(null);
        }}
        loading={operationLoading}
      />
    </Container>
  );
}