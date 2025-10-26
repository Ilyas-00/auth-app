// auth-frontend/src/contexts/AuthContext.ts
'use client'
import { authService } from "@/services/authService";
import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
    token : string | null;
    login : (username : string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null); 


interface AuthProviderProps {
    children: ReactNode;
}


export function AuthProvider ({ children } : AuthProviderProps) {
    const  [token, setToken] = useState<string | null>(null);


    const login = async(username: string, password: string) => {
        const newToken = await authService.login(username, password); 
        setToken(newToken); 
    }

    function logout () {
        setToken (null);
    }

    const isAuthenticated = !!token; 
    
    return ( 
        <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
    
}
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};