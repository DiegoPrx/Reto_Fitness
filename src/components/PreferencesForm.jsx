import React from 'react';
import styles from '../styles/FormFitness.module.css';

const timeSlots = [
  "06:00 - 08:00",
  "08:00 - 10:00",
  "10:00 - 12:00",
  "12:00 - 14:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
  "18:00 - 20:00",
  "20:00 - 22:00"
];

function PreferencesForm({ register, handleSubmit, onNext, onBack, errors }) {
  return (
    <form className={styles.form} onSubmit={handleSubmit(onNext)}>
      <h2>Preferencias de entrenamiento</h2>

      <select {...register('tipoEntrenamiento', { required: true })}>
        <option value="">Selecciona tipo</option>
        <option value="cardio">Cardio</option>
        <option value="fuerza">Fuerza</option>
        <option value="flexibilidad">Flexibilidad</option>
      </select>
      {errors?.tipoEntrenamiento && <span className={styles.error}>Este campo es obligatorio</span>}

      <input {...register('objetivo', { required: true })} placeholder="Objetivo principal" />
      {errors?.objetivo && <span className={styles.error}>Este campo es obligatorio</span>}

      <select {...register('disponibilidad', { required: true })} className={styles.select}>
        <option value="">Selecciona horario disponible</option>
        {timeSlots.map((slot) => (
          <option key={slot} value={slot}>{slot}</option>
        ))}
      </select>
      {errors?.disponibilidad && <span className={styles.error}>Este campo es obligatorio</span>}

      <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between' }}>
        {onBack && (
          <button type="button" onClick={onBack} className={styles.secondaryButton}>
            Atrás
          </button>
        )}
        <button type="submit">Siguiente</button>
      </div>
    </form>
  );
}

export default PreferencesForm;
