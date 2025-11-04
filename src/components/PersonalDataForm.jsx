import React from 'react';
import styles from '../styles/FormFitness.module.css';

function PersonalDataForm({ register, handleSubmit, onNext, errors }) {
  return (
    <form className={styles.form} onSubmit={handleSubmit(onNext)}>
      <h2>Datos Personales</h2>
      <input {...register('nombre', { required: true })} placeholder="Nombre" />
      {errors?.nombre && <span className={styles.error}>El nombre es obligatorio</span>}

      <input {...register('apellido', { required: true })} placeholder="Apellidos" />
      {errors?.apellido && <span className={styles.error}>Los apellidos son obligatorios</span>}

      <input 
        {...register('fechaNacimiento', { 
          required: "El año de nacimiento es obligatorio",
          pattern: {
            value: /^\d{4}$/,
            message: "Por favor ingresa un año válido de 4 dígitos"
          },
          validate: {
            notFuture: v => parseInt(v) <= new Date().getFullYear() || "El año no puede ser en el futuro",
            notTooOld: v => parseInt(v) >= 1900 || "Por favor ingresa un año válido"
          }
        })} 
        placeholder="Año de nacimiento (YYYY)" 
        maxLength={4}
      />
      {errors?.fechaNacimiento && <span className={styles.error}>{errors.fechaNacimiento.message}</span>}

      <button type="submit">Siguiente</button>
    </form>
  );
}

export default PersonalDataForm;
