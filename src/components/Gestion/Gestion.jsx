import { useEffect, useState } from "react";
import {
    readProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../../services/productosService";

import ListadoProductos from "../ListadoProductos/ListadoProductos";
import FormularioProducto from "../FormularioProducto/FormularioProducto";
import styles from "./Gestion.module.css";

const estadoInicialForm = {
    id: "",
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
    detalles: "",
    oferta: false
};

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [productoAEditar, setProductoAEditar] = useState(null);

    const modoEdicion = Boolean(productoAEditar);

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const datos = await readProductos();
                setProductos(datos);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        cargarProductos();
    }, []);

    const manejarCambio = (evento) => {
        const { name, value, type, checked } = evento.target;

        setDatosForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const manejarEditar = (producto) => {
        setProductoAEditar(producto);
        setDatosForm({
            id: producto.id ?? "",
            nombre: producto.nombre ?? "",
            precio: String(producto.precio ?? ""),
            stock: String(producto.stock ?? ""),
            imagen: producto.imagen ?? "",
            detalles: producto.detalles ?? "",
            oferta: Boolean(producto.oferta)
        });
    };

    const cancelarEdicion = () => {
        setProductoAEditar(null);
        setDatosForm(estadoInicialForm);
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const precioTexto = String(datosForm.precio ?? "").trim();
        const stockTexto = String(datosForm.stock ?? "").trim();

        const producto = {
            id: String(datosForm.id ?? "").trim(),
            nombre: String(datosForm.nombre ?? "").trim(),
            precio: Number(precioTexto),
            stock: Number(stockTexto),
            imagen: String(datosForm.imagen ?? "").trim(),
            detalles: String(datosForm.detalles ?? "").trim(),
            oferta: Boolean(datosForm.oferta)
        };

        if (
            !producto.id ||
            !producto.nombre ||
            precioTexto === "" ||
            !Number.isFinite(producto.precio) ||
            producto.precio <= 0 ||
            stockTexto === "" ||
            !Number.isInteger(producto.stock) ||
            producto.stock < 0
        ) {
            alert("Verifique los datos ingresados.");
            return;
        }

        try {
            if (modoEdicion) {
                const actualizado = await actualizarProducto(producto);
                setProductos((prev) =>
                    prev.map((prod) => (prod.id === actualizado.id ? actualizado : prod))
                );
                cancelarEdicion();
                alert("Producto actualizado correctamente.");
                return;
            }

            const creado = await crearProducto(producto);

            if (!creado) {
                alert("Ya existe un producto con ese ID.");
                return;
            }

            setProductos((prev) => [...prev, creado]);
            setDatosForm(estadoInicialForm);
            alert("Producto creado correctamente.");
        } catch (err) {
            console.error(err);
            alert(
                modoEdicion
                    ? "No se pudo actualizar el producto."
                    : "No se pudo crear el producto."
            );
        }
    };

    const manejarEliminar = async (id) => {
        const confirmar = window.confirm(
            "¿Desea eliminar este producto? Esta acción no se puede deshacer."
        );

        if (!confirmar) {
            return;
        }

        try {
            await eliminarProducto(id);

            setProductos((prev) => prev.filter((prod) => prod.id !== id));

            if (productoAEditar?.id === id) {
                cancelarEdicion();
            }

            alert("Producto eliminado correctamente.");
        } catch (err) {
            console.error(err);
            alert("No se pudo eliminar el producto.");
        }
    };

    if (cargando) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className={styles.container}>
            <h2>Gestión de productos</h2>

            <ListadoProductos
                productos={productos}
                onEditar={manejarEditar}
                onEliminar={manejarEliminar}
            />

            <FormularioProducto
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                modoEdicion={modoEdicion}
                onCancelar={cancelarEdicion}
            />
        </div>
    );
}

export default Gestion;