import React, { useState, useEffect } from "react";
import Item from "../Item/Item.jsx"; // Importamos tu componente de tarjeta
import styles from "./Productos.module.css"; // Usa los estilos de la grilla

function Productos({ Mensaje }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("/data/productos.json")
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("No se pudo cargar la información");
        return respuesta.json();
      })
      .then((datos) => setProductos(datos))
      .catch((error) => setError(error.message))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <p>Cargando productos, por favor espere...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>{Mensaje}</h1>
      <div className={styles.grilla}>
        {productos.map((producto) => (
          <Item 
            key={producto.id}
            id={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
            stock={producto.stock}
            imagen={producto.imagen}
          />
        ))}
      </div>
    </div>
  );
}

export default Productos;