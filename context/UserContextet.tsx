"use client"
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface User{
    username: string;
    color: string | "default";
    logo: string | "default";
    heroImage: string | "default";
}

interface UserContextType{
    user: User | null;
    setUser: (user: User | null) => void;
    updatePreferences: (newPreferences: Partial<User>) => void;
    logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children } : {children: ReactNode}){
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const userItem = localStorage.getItem("userInfo");
        if (userItem){ setUser(JSON.parse(userItem)); }
    }, []);

    useEffect(() => {
        if (user) { localStorage.setItem("userInfo", JSON.stringify(user)); }
    }, [user]);

    function updatePreferences(newPreferences: Partial<User>){
        if(user){
            const updatedUser = { ...user, ...newPreferences };
            setUser(updatedUser);
        }
    }

    function logout(){
        setUser(null);
        localStorage.removeItem("userInfo");
    }

    return (
        <UserContext.Provider value={{user, setUser, updatePreferences, logout}}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser(): UserContextType{
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser debe ser usado dentro UserProvider");
    }
    return context;
}