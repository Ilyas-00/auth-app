"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DevPage() {
  const { roles, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const allowed = ["DEVELOPPEUR", "TECHLEAD", "RESPONSABLE_IT"];

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) return router.push("/login");
      if (!roles.some(r => allowed.includes(r))) return router.push("/unauthorized");
    }
  }, [loading, roles, isAuthenticated, router]);

  if (loading) return <div>Chargement...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Page Dev</h1>
      <p>Bienvenue développeur !</p>
    </div>
  );
}
