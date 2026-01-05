"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminPage() {
  const { roles, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) return router.push("/login");
      if (!roles.includes("RESPONSABLE_IT")) return router.push("/unauthorized");
    }
  }, [loading, roles, isAuthenticated, router]);

  if (loading) return <div>Chargement...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Page Admin </h1>
      <p>Bienvenue Responsable IT !</p>
    </div>
  );
}

