import styles from './Item.module.css';
import { useState } from "react";
import { Link } from 'react-router-dom'; // Importamos Link
import { useCart } from '../../context/CartContext'; 

export default function Item({ id, nombre, precio, stock, imagen }) {

    const producto = {id, nombre, precio, stock, imagen};

    const [cantidad, setCantidad] = useState(stock > 0 ? 1 : 0);
    const { addToCart, getCantidadActual } = useCart();

    const cantidadActual = getCantidadActual(producto.id);

    const [esFavorito, setFavorito] = useState(false);
    const marcarComoFavorito =() => {
        setFavorito(!esFavorito);
    };

    const incrementar = () => {
        if (cantidadActual < stock) addToCart({id, nombre, precio, imagen }, 1);
        console.log("cantidad +:", cantidadActual)
    };

    const decrementar = () => {
        if (cantidadActual > 1) decrementarFromCart(id);
        console.log("cantidad -:", cantidadActual)
    };
    

    const handleAgregarAlCarrito = () => {
        if (stock === 0) return;
        addToCart({ id, nombre, precio, stock, imagen }, cantidadActual);
        alert(`Agregaste ${cantidadActual} unidades de ${nombre} al carrito.`);
    };

    return (
        <div className={styles.cuadro}>
            <img className={styles.imagen} src={imagen} alt={nombre} />
            <h3>{nombre}</h3>
            <p className={styles.text}>Precio: ${precio}</p>
            <p>Stock: {stock}</p>
            
            <div className={styles.botones}>
                <button onClick={decrementar} >-</button>
                <p className="pCantidad">{cantidadActual}</p>
                <button onClick={incrementar} >+</button>
            </div>
            
            {/* Botón para añadir al carrito */}
            <button 
                className={styles.btnAgregar} 
                onClick={handleAgregarAlCarrito}
                
            >
                {stock === 0 ? "Sin Stock" : "Agregar al Carrito"}
            </button>

            {/* ¡NUEVO BOTÓN! Enlace dinámico a la pantalla de detalles */}
            <Link to={`/productos/${id}`} className={styles.btnDetalle}>
                Ver detalle
            </Link>
        </div>
    );
}
