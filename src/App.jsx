import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ItemListContainer from "./components/ItemListContainer/ItemListContainer.jsx";
import FormularioContainer from "./components/FormularioContainer/FormularioContainer.jsx"; 
import Layout from "./components/Layout/Layout";
import Cart from "./components/Cart/Cart.jsx"; 
import ProductoDetalle from "./components/ProductoDetalle/ProductoDetalle.jsx"; // Importamos la página de detalles
import Gestion from "./components/Gestion/Gestion.jsx";
import './App.css';
import Login from './components/Login/Login';
import AccesoDenegado from "./components/AccesoDenegado/AccesoDenegado";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import Perfil from "./components/Perfil/Perfil.jsx";   
import Inicio from "./pages/Inicio"
import GestionCupones from "./components/Gestion/GestionCupones"
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer Mensaje={"Productos destacados"} />} />
        <Route path="/destacados" element={<ItemListContainer Mensaje={"Todos los productos"} />} />
        <Route path="/alta" element={<FormularioContainer />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route
    path="/acceso-denegado"
    element={<AccesoDenegado />}

/>
        <Route
    path="/gestion"
    element={
        <ProtectedRoute rolesPermitidos={["admin"]}>
            <Gestion />
        </ProtectedRoute>
    }
/>
        <Route path="/login" element={<Login/>}/>
        <Route
    path="/perfil"
    element={
        <ProtectedRoute>
            <Perfil />
        </ProtectedRoute>
    }
    
/>
  <Route
            path="/admin/cupones"
            element={
              <ProtectedRoute rolesPermitidos={["admin"]}>
                <GestionCupones />
              </ProtectedRoute>
            }
          />
      </Route>
    </Routes>
  );
}

export default App;
