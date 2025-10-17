"use client";
import Link from "next/link";
import "./footer.css";

export default function Footer(){
    return(
        <footer>
            <h4>© 2025 CYA&apos;s website</h4>
            <article className="footer-links">
                <Link href={"https://www.blizzard.com/es-es/privacy"} target="_blank">Aviso de Privacidad</Link>
                <Link href={"https://www.blizzard.com/es-es/legal"} target="_blank">Términos y Condiciones</Link>
            </article>
        </footer>
    )
}