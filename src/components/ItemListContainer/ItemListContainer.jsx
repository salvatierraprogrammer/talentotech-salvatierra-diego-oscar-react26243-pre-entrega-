import ItemList from "../ItemList/ItemList";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { readProductos } from "../../services/productosService";
export default function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

 
  useEffect(() => {
    readProductos()
        .then((datos) => {
            setProductos(datos);
        })
        .catch((error) => {
            setError(error.message);
        })
        .finally(() => {
            setCargando(false);
        });
}, []);

  return <ItemList productos={productos} />;
}
