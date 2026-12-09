import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Inicio.module.css';

const Inicio = () => {
  return (
    <main className={styles.container}>
      <div className={styles.topSection}>
        <img
          src="/destacado.jpg"
          alt="Destino turístico"
          className={styles.imgDestacado}
        />
        <div className={styles.texto}>
          <h2>Descubrí el mundo con nosotros</h2>
          <p>
            En Buenos Aires Travel te ofrecemos las mejores experiencias
            de viaje a los destinos más exclusivos. Planificá tu próxima
            aventura con nuestra selección de paquetes turísticos.
          </p>
        </div>
      </div>

      <Link to="/destacados" className={styles.btnDestacados}>
        Ver Destacados
      </Link>
    </main>
  );
};

export default Inicio;   