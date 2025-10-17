"use client"
import { FormEvent, useEffect, useState } from "react";
import "./login.css";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContextet";
export default function Login(){
    const [formData, setFormData] = useState({ username: "", password: "" });
    const [isError, setIsError] = useState(false);
    const router = useRouter();
    const { user, setUser } = useUser();

    useEffect(() => {
        if(user){ router.push("/"); }
    }, [user, router]);

    function handleSubmit(event: FormEvent<HTMLFormElement>){
        event.preventDefault();
        if(formData.username === "TEST" && formData.password === "123456"){
            setUser({ username: "TEST", color: "default", logo: "default", heroImage: "default" });
            router.push("/");
        }else{
            setIsError(true);
        }
    }
    
    return(
        <main>
            <section className="login">
                <h2>Iniciar Sesión</h2>
                <form onSubmit={handleSubmit} className={isError ? "error" : ""}>
                    <input 
                        type="text" 
                        placeholder="Usuario" 
                        value={formData.username} 
                        onChange={e => {
                            setFormData({ ...formData, username: e.target.value });
                            setIsError(false);
                        }}
                    />
                    <input 
                        type="password" 
                        placeholder="Contraseña" 
                        value={formData.password} 
                        onChange={e => {
                            setFormData({ ...formData, password: e.target.value });
                            setIsError(false);
                        }}
                    />
                    <button type="submit">Entrar</button>
                </form>
                {isError && (
                    <div className="error-message">
                        Usuario o contraseña incorrectos
                    </div>
                )}
            </section>
        </main>
    )
}