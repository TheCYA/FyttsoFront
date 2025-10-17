"use client"

import { useUser } from "@/context/UserContextet"
import { useRouter } from "next/navigation";
import { FormEvent, useEffect } from "react";
import "./configuration.css";

export default function Configuration(){
    const { user, updatePreferences } = useUser();
    const router = useRouter();

    useEffect(() => {
        if(!user) {
            router.push("/login");
        }
    }, [user])

    function handleSubmit(event:FormEvent, field: "logo" | "color" | "heroImage"){
        event.preventDefault();
        if(field === "color"){
            const input = (event.target as HTMLFormElement).elements[0] as HTMLInputElement;
            const color = input.value;
            updatePreferences({ color });
        } else if(field === "logo" || field === "heroImage"){
            const input = (event.target as HTMLFormElement).elements[0] as HTMLInputElement;
            const file = input.files?.[0];
            if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    updatePreferences({ [field]: reader.result as string });
                };
                reader.readAsDataURL(file);
            }
        }
    }
    return(
        <main>
            <section className="config">
                <h2>Panel de Control</h2>
                <article className="personalization">
                    <h3>Cambia el logo</h3>
                    <form onSubmit={e => handleSubmit(e, "logo")}>
                        <input type="file" accept="image/*"  className="file-input"/>
                        <button type="submit">Subir Logo</button>
                    </form>
                    <h3>Cambia el color de la barra</h3>
                    <form onSubmit={e => handleSubmit(e, "color")} >
                        <input type="color" className="color-input"/>
                        <button type="submit">Cambiar Color</button>
                    </form>
                    <h3>Cambia la imagen del hero</h3>
                    <form onSubmit={e => handleSubmit(e, "heroImage")}>
                        <input type="file" accept="image/*" className="file-input"/>
                        <button type="submit">Subir Imagen</button>
                    </form>
                </article>
            </section>
        </main>
    )
}