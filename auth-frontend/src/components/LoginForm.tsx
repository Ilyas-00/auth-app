'use client'

import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  TextField,
  Typography
} from '@mui/material';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(username, password); 
      //alert("connexion reussi");
      router.push('/dashboard');
    } catch (error) {
      alert("Erreur: " + (error as Error).message);
    } finally {
      setLoading(false); 
    }
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        width: '300px',
        margin: '0 auto',
        mt: 5,
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        Login
      </Typography>
      <TextField
        label="Username"
        variant="outlined"
        fullWidth
        required
        onChange={e => setUsername(e.target.value)}
        disabled={loading}
      />
      <TextField
        label="Password"
        type="password"
        variant="outlined"
        fullWidth
        required
        onChange={e => setPassword(e.target.value)}
        disabled={loading}
      />
      <Button 
        variant="contained" 
        color="primary" 
        type="submit"
        disabled= {loading}
      >
        {loading ? 'Connexion...' : 'Se connecter'} 

      </Button>
    </Box>
  );
}

