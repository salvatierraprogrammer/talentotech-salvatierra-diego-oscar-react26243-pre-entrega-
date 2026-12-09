import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase/config";
import styles from "./Cart.module.css";

const Cart = () => {
  const { cart, clearCart, removeItem } = useCart();
  const navigate = useNavigate();

  const [codigoInput, setCodigoInput] = useState("");
  const [cuponAplicado, setCuponAplicado] = useState(null);
  const [mensajeCupon, setMensajeCupon] = useState("");
  const [buscandoCupon, setBuscandoCupon] = useState(false);

  const subtotal = cart.reduce((acc, item) => {
    const precio = Number(item.precio) || 0;
    const cantidad = Number(item.quantity) || 0;
    return acc + precio * cantidad;
  }, 0);

  const porcentajeDescuento = cuponAplicado
    ? Number(cuponAplicado.descuento) || 0
    : 0;
  const montoDescuento = Math.round((subtotal * porcentajeDescuento) / 100);
  const totalFinal = Math.max(0, subtotal - montoDescuento);

  const handleAplicarCupon = async (e) => {
    e.preventDefault();
    const codigoLimpio = codigoInput.trim().toUpperCase();

    if (!codigoLimpio) {
      setMensajeCupon("Ingresá un código de cupón.");
      return;
    }

    setBuscandoCupon(true);
    setMensajeCupon("");

    try {
      const cuponesRef = collection(db, "cupones");
      const q = query(cuponesRef, where("codigo", "==", codigoLimpio));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setCuponAplicado(null);
        setMensajeCupon("El cupón ingresado no existe.");
      } else {
        const docData = snapshot.docs[0].data();
        setCuponAplicado({
          codigo: docData.codigo,
          descuento: Number(docData.descuento) || 0,
        });
        setMensajeCupon(
          `Cupón ${docData.codigo} aplicado (${docData.descuento}% OFF).`
        );
      }
    } catch (error) {
      console.error("Error al buscar el cupón:", error);
      setMensajeCupon("Ocurrió un error al validar el cupón.");
    } finally {
      setBuscandoCupon(false);
    }
  };

  const handleQuitarCupon = () => {
    setCuponAplicado(null);
    setCodigoInput("");
    setMensajeCupon("");
  };

  const handleFinalizarCompra = () => {
    const totalAbonado = totalFinal;
    handleQuitarCupon();
    clearCart();
    alert(`Gracias por comprar. Total abonado: $${totalAbonado}`);
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className={styles.vacio}>
        <h2>El carrito está vacío</h2>
        <p>Agregá productos para continuar la compra.</p>
        <Link to="/productos">Ir a Productos</Link>
      </div>
    );
  }

  return (
    <div className={styles.contenedor}>
      <h1 className={styles.titulo}>Carrito de Compras</h1>

      {cart.map((item) => (
        <div key={item.id} className={styles.item}>
          <h4>{item.nombre}</h4>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio unitario: ${item.precio}</p>
          <p>Subtotal: ${item.precio * item.quantity}</p>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className={styles.btnEliminar}
          >
            Eliminar producto
          </button>
        </div>
      ))}

      <form onSubmit={handleAplicarCupon} className={styles.formCupon}>
        <label htmlFor="codigoCupon">Código de descuento:</label>
        <input
          id="codigoCupon"
          type="text"
          value={codigoInput}
          onChange={(e) => setCodigoInput(e.target.value)}
          placeholder="Ej: viaje2027"
        />
        <button
          type="submit"
          disabled={buscandoCupon}
          className={styles.btnCupon}
        >
          {buscandoCupon ? "Validando..." : "Aplicar cupón"}
        </button>
        {cuponAplicado && (
          <button
            type="button"
            onClick={handleQuitarCupon}
            className={styles.btnQuitarCupon}
          >
            Quitar cupón
          </button>
        )}
      </form>

      {mensajeCupon && <p className={styles.mensajeCupon}>{mensajeCupon}</p>}

      <div className={styles.totales}>
        <p>Subtotal: ${subtotal}</p>
        {cuponAplicado && (
          <p className={styles.descuento}>
            Descuento ({cuponAplicado.codigo} - {porcentajeDescuento}%): -$
            {montoDescuento}
          </p>
        )}
        <p className={styles.totalFinal}>Total a pagar: ${totalFinal}</p>
      </div>

      <div className={styles.acciones}>
        <button
          type="button"
          onClick={() => {
            handleQuitarCupon();
            clearCart();
          }}
          className={styles.btnVaciar}
        >
          Vaciar Carrito
        </button>
        <button
          type="button"
          onClick={handleFinalizarCompra}
          className={styles.btnFinalizar}
        >
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};

export default Cart;