// auth-frontend/src/components/LoginForm.tsx

// display a  login page with username and password fields and submit button 
// gerer les errors aussi 
'use client'

// import ClientThemeProvider from './ClientThemeProvider';
import { useAuth } from '@/contexts/AuthContext';
import { use, useState } from 'react';
import { useRouter} from 'next/navigation';
import {
    Box, 
    Button, 
    TextField, 
    Typography,
    Alert
}   from '@mui/material';


export default function LoginForm() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const {login} = useAuth();
    // const auth = useAuth();
    // console.log(auth);

    const router = useRouter(); 
    

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            await login(username, password); 
            alert("login reussi")
            router.push('/dashboard')
        } catch (error) {
            alert("Erreur: " + (error as Error).message); 
        }
    }

    return(
        <Box
            component="form"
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
                label="Username or Email"
                type='email'
                variant="outlined"
                fullWidth
                required
                onChange={e => setUsername(e.target.value)}
            />
            <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                required
                onChange={e => setPassword(e.target.value)}
            />
            <Button 
                variant="contained" 
                color="primary" 
                type="submit" 
                onClick={handleSubmit}
                >
                Submit
            </Button>
        </Box>
    )
}