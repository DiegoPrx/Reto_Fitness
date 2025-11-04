import React, { useEffect, useState } from 'react';
import styles from '../styles/FormFitness.module.css';

function ContactForm({ register, handleSubmit, onNext, onBack, errors, watch }) {
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [citiesError, setCitiesError] = useState(null);

  // Observar país (opcional)
  const country = watch ? watch('country') : undefined;

  useEffect(() => {
    let abort = false;

    async function fetchCitiesByCountry(c) {
      if (!c) {
        setCities([]);
        setCitiesError(null);
        return;
      }
      setLoadingCities(true);
      setCitiesError(null);
      try {
        const resp = await fetch('https://countriesnow.space/api/v0.1/countries/cities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ country: c }),
        });
        const json = await resp.json();
        if (abort) return;
        if (!json.error && Array.isArray(json.data)) {
          setCities(json.data);
        } else {
          setCities([]);
          setCitiesError(json.msg || 'No cities found');
        }
      } catch (err) {
        if (abort) return;
        console.error('Error fetching cities:', err);
        setCities([]);
        setCitiesError('Error fetching cities');
      } finally {
        if (!abort) setLoadingCities(false);
      }
    }

    // debounce al escribir país
    const t = setTimeout(() => fetchCitiesByCountry(country), 350);
    return () => {
      abort = true;
      clearTimeout(t);
    };
  }, [country]);

  return (
    <form className={styles.form} onSubmit={handleSubmit(onNext)}>
      <h2>Información de contacto</h2>

      <label className={styles.label} htmlFor="email">Correo electrónico</label>
      <input id="email" {...register('email', { required: true, pattern: /^\S+@\S+$/i })} placeholder="correo@ejemplo.com" />
      {errors?.email && <span className={styles.error}>Correo electrónico inválido</span>}

      <label className={styles.label} htmlFor="telefono">Teléfono</label>
      <input id="telefono" {...register('telefono', { required: true })} placeholder="+34 600 000 000" />
      {errors?.telefono && <span className={styles.error}>El teléfono es obligatorio</span>}

      <label className={styles.label} htmlFor="direccion">Dirección</label>
      <input id="direccion" {...register('direccion', { required: true })} placeholder="Calle, número, ciudad" />
      {errors?.direccion && <span className={styles.error}>La dirección es obligatoria</span>}

      <label className={styles.label} htmlFor="country">País ( en inglés)</label>
      <input id="country" {...register('country')} placeholder="ej. Spain" />

      <label className={styles.label} htmlFor="ciudad">Ciudad</label>
      {loadingCities && <p className={styles.helper}>Buscando ciudades...</p>}
      {!loadingCities && cities && cities.length > 0 ? (
        <select id="ciudad" {...register('ciudad', { required: true })} className={styles.select}>
          <option value="">Selecciona ciudad</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      ) : (
        <input id="ciudad" {...register('ciudad', { required: true })} placeholder="ej. Madrid" />
      )}
      {citiesError && <span className={styles.error}>{citiesError}</span>}
      {errors?.ciudad && <span className={styles.error}>La ciudad es obligatoria (se usará para mostrar población)</span>}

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

export default ContactForm;
