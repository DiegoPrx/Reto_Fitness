import React from 'react';
import styles from '../styles/FormFitness.module.css';

function SuccessMessage({ data = {}, population = null, loading = false }) {
  return (
    <div className={styles.successContainer}>
      <h2>¡Registro completado — Bienvenido/a! 🎉</h2>
      <p>Gracias por unirte, <strong>{data.nombre} {data.apellido}</strong>.</p>

      <div className={styles.summaryCard}>
        <h3>Resumen de tu registro</h3>
        <ul>
          <li><strong>Correo electrónico:</strong> {data.email}</li>
          <li><strong>Teléfono:</strong> {data.telefono}</li>
          <li><strong>Ciudad:</strong> {data.ciudad || '—'}</li>
        </ul>
      </div>

      <div className={styles.populationCard}>
        <h3>Datos de población</h3>
        {loading && <p>Cargando datos de población...</p>}
        {!loading && population && population.city && (
          <div>
            <p><strong>{population.city}, {population.country}</strong></p>
            {population.populationCounts && population.populationCounts.length > 0 ? (
              <p>Población ({population.populationCounts[0].year}): {population.populationCounts[0].value}</p>
            ) : (
              <p>{population.message || 'No disponible'}</p>
            )}
          </div>
        )}
        {!loading && !population && <p>No se encontraron datos de población para la ciudad proporcionada.</p>}
      </div>

    </div>
  );
}

export default SuccessMessage;
