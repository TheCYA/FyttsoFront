"use client"
import Link from "next/link";
import "./header.css";
import { useState } from "react";
import Menu from "./Menu";
import { useUser } from "@/context/UserContextet";

export default function Header(){
    const [isHovered, setIsHovered] = useState(false);
    const {user} = useUser();
    const color = user?.color !== "default" ? user?.color : "#000";
    return(
        <header style={{backgroundColor: color}}>
            <div className="home"><Link href={"/"}>
                {user?.logo && user.logo !== "default" ? <img src={user.logo} alt="Logo" /> : "Inicio"}
            </Link></div>
            <div onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onClick={() => setIsHovered(!isHovered)} className="account">
                Cuenta
                {isHovered && (<Menu/>)}
            </div>
        </header>
    )
}