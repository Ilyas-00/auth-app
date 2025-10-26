// auth-frontend/src/app/dashboard/page.tsx
/*
"use client";

import { useEffect, useState } from "react";
import { Typography, Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import api from "@/utils/api";

export default function Dashboard() {
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    api
      .get("/hello")
      .then((res) => setMessage(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        router.push("/login");
      });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Tableau de bord
      </Typography>
      <Typography variant="body1">{message || "Chargement..."}</Typography>
      <Button
        onClick={handleLogout}
        sx={{ mt: 2 }}
        variant="outlined"
        color="error"
      >
        Se déconnecter
      </Button>
    </Box>
  );
}
*/