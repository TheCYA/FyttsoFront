"use client";
import "./global.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UserProvider } from "@/context/UserContextet";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <UserProvider>
        <Header/>
        {children}
        <Footer/>
        </UserProvider>
      </body>
    </html>
  );
}
