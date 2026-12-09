import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";
import { db } from "../firebase/config";

const COLECCION_PRODUCTOS = "productos";
const productosRef = collection(db, COLECCION_PRODUCTOS);

// READ
export const readProductos = async () => {
    const resp = await getDocs(productosRef);
    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id
    }));
};

// CREATE
export const crearProducto = async (producto) => {
    const { id, ...datosProducto } = producto;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, COLECCION_PRODUCTOS, idLimpio);
    const documentoExistente = await getDoc(docRef);

    if (documentoExistente.exists()) {
        return null;
    }

    await setDoc(docRef, datosProducto);
    return { ...datosProducto, id: idLimpio };
};

// UPDATE
export const actualizarProducto = async (producto) => {
    const { id, ...datosProducto } = producto;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, COLECCION_PRODUCTOS, idLimpio);

    await updateDoc(docRef, datosProducto);
    return { ...datosProducto, id: idLimpio };
};

// DELETE
export const eliminarProducto = async (id) => {
    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    await deleteDoc(docRef);
};