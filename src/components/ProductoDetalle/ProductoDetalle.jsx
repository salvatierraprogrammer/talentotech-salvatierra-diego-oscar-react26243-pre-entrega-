import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './ProductoDetalle.module.css';

const ProductoDetalle = () => {
  const { id } = useParams();

  // Array de datos extendidos de los viajes
  const viajes = [
  {
    "id": 1,
    "nombre": "Excursión al Tigre",
    "precio": 25000,
    "stock": 10,
    "imagen": "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    "descripcion": "Navegá por los canales del Delta del Paraná y descubrí la vida isleña. Incluye paseo en catamarán, visita al Puerto de Frutos y tiempo libre para almorzar frente al río.",
    "duracion": "Día completo (8 horas)",
    "incluye": [
      "Traslado ida y vuelta desde punto de encuentro",
      "Paseo en lancha/catamarán guiado",
      "Coordinador bilingüe en todo el trayecto"
    ],
    "itinerario": "09:00 - Salida hacia Tigre. 10:30 - Paseo náutico por los canales principales. 12:30 - Tiempo libre en el Puerto de Frutos. 15:30 - Recorrido por el Paseo Victorica. 17:00 - Regreso."
  },
  {
    "id": 2,
    "nombre": "Día de campo",
    "precio": 40000,
    "stock": 8,
    "imagen": "https://media-cdn.tripadvisor.com/media/photo-s/14/60/94/fe/dia-de-campo.jpg",
    "descripcion": "Disfrutá de una jornada única en una auténtica estancia pampeana argentina. Viví las tradiciones gauchas, cabalgatas libres y un almuerzo criollo de primer nivel.",
    "duracion": "9 horas",
    "incluye": [
      "Recepción con empanadas fritas y vino/jugo",
      "Almuerzo: Asado completo con ensaladas y postre",
      "Merienda con pastelitos criollos y mate",
      "Show de danzas folclóricas y destreza criolla"
    ],
    "itinerario": "10:00 - Bienvenida en la estancia. 11:00 - Actividades libres (cabalgatas, piscina, sulky). 13:00 - Almuerzo asado y show folclórico. 15:30 - Demostración de carrera de sortijas. 17:00 - Merienda y cierre."
  },
  {
    "id": 3,
    "nombre": "City Tour Buenos Aires",
    "precio": 18000,
    "stock": 15,
    "imagen": "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=800&q=80",
    "descripcion": "Un recorrido imperdible por la historia, arquitectura y cultura de la Reina del Plata. Ideal para fotografiar los hitos urbanos más emblemáticos de Buenos Aires.",
    "duracion": "Media tarde (4 horas)",
    "incluye": [
      "Transporte en minibús climatizado",
      "Guía profesional acreditado",
      "Paradas fotográficas en puntos estratégicos"
    ],
    "itinerario": "14:00 - Inicio en Plaza de Mayo y Catedral. 14:45 - Recorrido por San Telmo. 15:30 - Visita a Caminito en La Boca. 16:30 - Parada fotográfica junto al Obelisco. 17:15 - Cierre moderno en Puerto Madero."
  },
  {
    "id": 4,
    "nombre": "Escapada a San Antonio de Areco",
    "precio": 35000,
    "stock": 6,
    "imagen": "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    "descripcion": "Viajá en el tiempo visitando la cuna de la tradición gauchesca. Recorreremos las calles coloniales del pueblo histórico, pulperías centenarias y museos de platería.",
    "duracion": "Día completo (10 horas)",
    "incluye": [
      "Traslados en bus privado",
      "Entradas guiadas al Museo Gauchesco Ricardo Güiraldes",
      "Visita exclusiva a taller de platería artesanal"
    ],
    "itinerario": "08:00 - Partida desde CABA. 10:00 - Arribo y caminata por el casco histórico. 11:30 - Entrada al museo de la tradición. 13:00 - Almuerzo libre. 15:00 - Recorrido por talleres de plateros locales. 18:00 - Regreso."
  }
];


  // Buscamos el viaje que coincida con el ID de la URL
  const viajeSeleccionado = viajes.find(item => item.id === parseInt(id));

  // Si el usuario escribe en la URL un ID inválido
  if (!viajeSeleccionado) {
    return (
      <div className={styles.errorContainer}>
        <h2>Destino no encontrado</h2>
        <p>Lo sentimos, el tour con ID {id} no está en nuestro catálogo actual.</p>
        <Link to="/productos" className={styles.btnVolver}>Ver otros destinos</Link>
      </div>
    );
  }

  return (
    <div className={styles.detalleContainer}>
      <Link to="/productos" className={styles.linkVolver}>← Volver a productos</Link>
      
      <div className={styles.layoutCard}>
        {/* Imagen del Destino */}
        <div className={styles.colImagen}>
          <img src={viajeSeleccionado.imagen} alt={viajeSeleccionado.nombre} />
        </div>

        {/* Información Técnica e Itinerario */}
        <div className={styles.colInfo}>
          <span className={styles.duracionTag}>⏳ {viajeSeleccionado.duracion}</span>
          <h1>{viajeSeleccionado.nombre}</h1>
          <p className={styles.precio}>${viajeSeleccionado.precio.toLocaleString('es-AR')}</p>
          <p className={styles.descripcion}>{viajeSeleccionado.descripcion}</p>
          
          <div className={styles.seccionServicios}>
            <h3>¿Qué incluye esta experiencia?</h3>
            <ul>
              {viajeSeleccionado.incluye.map((item, idx) => (
                <li key={idx}>✓ {item}</li>
              ))}
            </ul>
          </div>

          <div className={styles.seccionItinerario}>
            <h3>Itinerario estimado</h3>
            <p>{viajeSeleccionado.itinerario}</p>
          </div>

          <p className={styles.stock}>Lugares disponibles: <strong>{viajeSeleccionado.stock}</strong></p>
        </div>
      </div>
    </div>
  );
};

export default ProductoDetalle;
