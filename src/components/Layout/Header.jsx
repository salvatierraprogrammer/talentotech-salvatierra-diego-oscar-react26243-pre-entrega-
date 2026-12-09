import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext'; 

const Header = () => {
  const { cart } = useCart();
  const { user, logout } = useAuth(); 

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.containerImg}>
        <img 
          src="/icons.png" 
          alt="Logo de la agencia de viajes Buenos Aires Travel" 
        />
      </div>
      
      <nav>
        <ul className={styles.nav}>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/destacados">Destacados</Link></li>
        
          <li><Link to="/productos">Productos</Link></li>
          <li>
            <Link to="/carrito">
              Carrito {totalItems > 0 && <span className={styles.badge}>({totalItems})</span>}
            </Link>
          </li>

          {user ? (
            <>
              {user.rol === 'admin' && (
                <>
                 <li>
                <Link to="/admin/cupones" className={styles.enlace}>Gestión de Cupones</Link>
              </li>
                  <li><Link to="/alta">Nuevo Producto</Link></li>
                  <li><Link to="/gestion">Gestión</Link></li>
                </>
              )}
              <li>
                <span>¡Hola, {user.email}!</span>
                <button onClick={logout}>Cerrar Sesión</button>
              </li>
            </>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;   