// auth-frontend/src/app/dashboard/page.tsx

'use client'
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { token, logout } = useAuth();
  const router = useRouter(); 

  return (
    <div style={{ padding: '20px' }}>
        <h1>Dashboard</h1>

        <p>Bienvenue Ilyas ! Tu es connecté.</p>

        <button 
            onClick={(logout) => router.push('/login')} 
        >
          Se déconnecter
         </button>

        <div style={{ marginTop: '20px' }}>

        <h3>Ton token JWT :</h3>

            <pre style={{ background: '#f5f5f5', padding: '10px', overflow: 'auto' }}>
            {token}
            </pre>

        </div>
    </div>
  );
}