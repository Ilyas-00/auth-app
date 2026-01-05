"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LeadPage() {
  const { roles, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const allowed = ["TECHLEAD", "RESPONSABLE_IT"];

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) return router.push("/login");
      if (!roles.some(r => allowed.includes(r))) return router.push("/unauthorized");
    }
  }, [loading, roles, isAuthenticated, router]);

  if (loading) return <div>Chargement...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Page Lead</h1>
      <p>Bienvenue Tech Lead ou Responsable IT !</p>
    </div>
  );
}
