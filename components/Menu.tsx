"use client"
import Link from "next/link";
import "./menu.css";
import { useUser } from "@/context/UserContextet";

export default function Menu({ classname }: Readonly<{ classname?: string}>){
    const { user, logout } = useUser();

    return(
        <section className={`menu ${classname}`}>
            {user && <div>Hola, {user.username}</div>}
            {!user && <div><Link href={"/login"}>Iniciar sesión</Link></div>}
            <div><Link href={"/configuration"}>Configuraciones</Link></div>
            {user && <div className="logout" onClick={logout}>Cerrar sesión</div>}
        </section>
    )
}