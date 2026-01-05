"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";

interface CategoryModalProps {
  open: boolean;
  isEditing: boolean;
  initialName?: string;
  onClose: () => void;
  onSave: (name: string) => Promise<void>;
}

export default function CategoryModal({
  open,
  isEditing,
  initialName = "",
  onClose,
  onSave,
}: CategoryModalProps) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setName(initialName);
      setError("");
    }
  }, [open, initialName]);

  const handleSave = async () => {
    if (!name.trim()) {
      setError("Le nom ne peut pas être vide");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await onSave(name);
      setName("");
      onClose();
    } catch (err) {
      setError("Une erreur s'est produite");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setName("");
    setError("");
    onClose();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleSave();
    }
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        {isEditing ? "Modifier la catégorie" : "Créer une catégorie"}
      </DialogTitle>
      <DialogContent sx={{ paddingTop: 2 }}>
        <TextField
          autoFocus
          label="Nom de la catégorie"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={handleKeyPress}
          error={!!error}
          helperText={error}
          disabled={loading}
          variant="outlined"
        />
      </DialogContent>
      <DialogActions sx={{ padding: 2 }}>
        <Button onClick={handleCancel} disabled={loading}>
          Annuler
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          color="primary"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : undefined}
        >
          {isEditing ? "Modifier" : "Créer"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}