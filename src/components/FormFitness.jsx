import React, { useState } from "react";
import { useForm } from "react-hook-form";
import PersonalDataForm from "./PersonalDataForm.jsx";
import ContactForm from "./ContactForm.jsx";
import PreferencesForm from "./PreferencesForm.jsx";
import PaymentForm from "./PaymentForm.jsx";
import SuccessMessage from "./SuccessMessage.jsx";
import styles from "../styles/FormFitness.module.css";

export default function FormFitness() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [populationInfo, setPopulationInfo] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm();

  // Avanzar de paso
  const handleNext = (data) => {
    setFormData({ ...formData, ...data });
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  // Retroceder
  const handleBack = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  // Envío final (simulado)
  const handleSubmitAll = async (data) => {
    const fullData = { ...formData, ...data };
    setFormData(fullData);

    // Try to fetch population info for the provided city (if any)
    const city = (fullData.ciudad || fullData.city || fullData.direccion || "").toString();
    setLoading(true);
    try {
      console.log("📦 Datos enviados al servidor (simulado):", fullData);

      if (city) {
        try {
          const resp = await fetch("https://countriesnow.space/api/v0.1/countries/population/cities", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ city: city }),
          });
          const json = await resp.json();
          if (!json.error && json.data) {
            setPopulationInfo(json.data);
          } else {
            setPopulationInfo({ city, message: json.msg || "No data" });
          }
        } catch (err) {
          console.error("Error fetching population:", err);
          setPopulationInfo({ city, message: "Error al obtener datos" });
        }
      }

      alert("✅ Registro completado correctamente. ¡Bienvenido a FitLife!");
      setStep(step + 1);
      reset();
    } catch (error) {
      console.error("❌ Error al registrar:", error);
      alert("❌ Ocurrió un error. Intenta nuevamente.");
    }
    setLoading(false);
  };

  return (
    <div>
      {/* Barra de progreso */}
      <div className={styles.progressContainer}>
        <div className={`${styles.step} ${step >= 1 ? styles.active : ""}`}>1</div>
        <div className={`${styles.line} ${step >= 2 ? styles.active : ""}`}></div>
        <div className={`${styles.step} ${step >= 2 ? styles.active : ""}`}>2</div>
        <div className={`${styles.line} ${step >= 3 ? styles.active : ""}`}></div>
        <div className={`${styles.step} ${step >= 3 ? styles.active : ""}`}>3</div>
        <div className={`${styles.line} ${step >= 4 ? styles.active : ""}`}></div>
        <div className={`${styles.step} ${step >= 4 ? styles.active : ""}`}>4</div>
        <div className={`${styles.line} ${step >= 5 ? styles.active : ""}`}></div>
        <div className={`${styles.step} ${step >= 5 ? styles.active : ""}`}>5</div>
      </div>

      {/* Formulario dinámico */}
      {step === 1 && (
        <PersonalDataForm
          register={register}
          handleSubmit={handleSubmit}
          onNext={handleNext}
          errors={errors}
        />
      )}

      {step === 2 && (
        <ContactForm
          register={register}
          handleSubmit={handleSubmit}
          onNext={handleNext}
          onBack={handleBack}
          errors={errors}
          watch={watch}
        />
      )}

      {step === 3 && (
        <PreferencesForm
          register={register}
          handleSubmit={handleSubmit}
          onNext={handleNext}
          onBack={handleBack}
          errors={errors}
        />
      )}

      {step === 4 && (
        <PaymentForm
          register={register}
          handleSubmit={handleSubmit}
          onSubmitAll={handleSubmitAll}
          onBack={handleBack}
          errors={errors}
        />
      )}

      {step === 5 && <SuccessMessage data={formData} population={populationInfo} loading={loading} />}
    </div>
  );
}
