"use client"
import { useUser } from "@/context/UserContextet";
import "./home.css";
import { DragEvent, useState } from "react";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  status: "pre-sale" | "sale" | "sold-out";
}

const firstStatus: Product[] = [
  {
    id: 1,
    title: "Producto 1",
    description: "Descripción del Producto 1",
    price: 299,
    status: "pre-sale"
  },
  {
    id: 2,
    title: "Producto 2",
    description: "Descripción del Producto 2",
    price: 159,
    status: "pre-sale"
  },
  {
    id: 3,
    title: "Producto 3",
    description: "Descripción del Producto 2",
    price: 799,
    status: "pre-sale"
  },
  {
    id: 4,
    title: "Producto 4",
    description: "Descripción del Producto 4",
    price: 99,
    status: "pre-sale"
  },
];


export default function Home() {
  const { user } = useUser();
  const heroImage = user?.heroImage !== "default" ? user?.heroImage : "/default-hero.jpg";
  const [products, setProducts] = useState<Product[]>(firstStatus);

  function getProductsByStatus(status: Product["status"]): Product[] {
    return products.filter(p => p.status === status);
  }

  function handleDragStart(event: DragEvent<HTMLElement>, item: Product): void {
    event.dataTransfer.clearData();
    event.dataTransfer.setData("itemId", item.id.toString());
  }

  function handleDragOver(event: DragEvent<HTMLElement>) {
    event.preventDefault();
  }

  function handleDrop(event: DragEvent<HTMLElement>, status: Product["status"]): void {
    const itemId = event.dataTransfer.getData("itemId");
    console.log(itemId)
    setProducts(prev => prev.map(p => p.id.toString() === itemId ? { ...p, status: status } : p));
  }

  return (
    <main style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-content">
        <h1 className="hero-title">Prueba FYTTSO</h1>
      </div>
      <section className="drag-drop">
        <h2>Muestra de drag and drop</h2>
        <section className="wrapper">
          <section className="drop-area pre-sale" onDrop={(e) => handleDrop(e, "pre-sale")} onDragOver={(e) => handleDragOver(e)}>
            <h3>Articulos en Preventa</h3>
            {getProductsByStatus("pre-sale").map(product => (
              <article className="drop-item" key={product.id} draggable onDragStart={(event) => handleDragStart(event, product)}>
                <h3><strong>{product.title}</strong></h3>
                <p>{product.description}</p>
                <p>${product.price}</p>
              </article>
            ))}
          </section>
          <section className="drop-area sale" onDrop={(e) => handleDrop(e, "sale")} onDragOver={(e) => handleDragOver(e)}>
            <h3>Articulos en Venta</h3>
            {getProductsByStatus("sale").map(product => (
              <article className="drop-item" key={product.id} draggable onDragStart={(event) => handleDragStart(event, product)}>
                <h3><strong>{product.title}</strong></h3>
                <p>{product.description}</p>
                <p>${product.price}</p>
              </article>
            ))}
          </section>
          <section className="drop-area sold-out" onDrop={(e) => handleDrop(e, "sold-out")} onDragOver={(e) => handleDragOver(e)}>
            <h3>Articulos Agotados</h3>
            {getProductsByStatus("sold-out").map(product => (
              <article className="drop-item" key={product.id} draggable onDragStart={(event) => handleDragStart(event, product)}>
                <h3><strong>{product.title}</strong></h3>
                <p>{product.description}</p>
                <p>${product.price}</p>
              </article>
            ))}
          </section>
        </section>

      </section>
    </main>
  );
}