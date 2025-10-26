// auth-frontend/src/app/login/page.tsx
/*
"use client";

import { useState } from "react";
import { TextField, Button, Typography, Container, Box, CircularProgress } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append("client_id", "nextjs-client");
      params.append("client_secret", "sNIp6p1kYxeNxdGF4EiuW7AeD0eER2JY");
      params.append("grant_type", "password");
      params.append("username", username);
      params.append("password", password);

      const res = await axios.post(
        "http://localhost:8080/realms/auth-app/protocol/openid-connect/token",
        params,
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      );

      const token = res.data.access_token;
      localStorage.setItem("token", token);

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Identifiants incorrects ou serveur indisponible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      }}
    >
      <Container maxWidth="xs">
        <Box
          sx={{
            p: 4,
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 12,
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
            login
          </Typography>

          <form onSubmit={handleLogin} style={{ width: "100%" }}>
            <TextField
              label="Nom d'utilisateur"
              variant="outlined"
              fullWidth
              margin="normal"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#ddd" } }}
            />
            <TextField
              label="Mot de passe"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#ddd" } }}
            />

            {error && (
              <Typography color="error" sx={{ mt: 1, textAlign: "center" }}>
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                py: 1.3,
                fontWeight: "bold",
                fontSize: "1rem",
                background:
                  "linear-gradient(90deg, #4b6cb7 0%, #182848 100%)",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #3551a4 0%, #121a35 100%)",
                },
              }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Se connecter"}
            </Button>
          </form>
        </Box>
      </Container>
    </Box>
  );
}
*/