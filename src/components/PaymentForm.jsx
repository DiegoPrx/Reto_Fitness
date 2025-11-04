import React, { useState } from 'react';
import styles from '../styles/FormFitness.module.css';

// Local assets (user provided)
import BizumImg from '../../Bizum-1024x463.png';
import MastercardImg from '../../Mastercard-logo.svg.png';
import CryptoImg from '../../cirpto.png';

function PaymentForm({ register, handleSubmit, onSubmitAll, onBack, errors }) {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
    register('metodoPago').onChange({ target: { value: method } });
  };

  const handleKeySelect = (e, method) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleMethodChange(method);
    }
  };

  // Payment option definitions to avoid repetition in JSX
  const paymentOptions = [
    { id: 'bizum', label: 'Bizum', renderLogo: () => <img src={BizumImg} alt="Bizum" className={styles.paymentLogo} /> },
    { id: 'tarjeta', label: 'Tarjeta de crédito/débito', renderLogo: () => (
        <div className={styles.cardLogos}>
          <img src={MastercardImg} alt="Mastercard" className={styles.paymentLogo} />
        </div>
      )
    },
    { id: 'crypto', label: 'Criptomonedas', renderLogo: () => (
        <div className={styles.cryptoLogos}>
          <img src={CryptoImg} alt="Cripto" className={styles.paymentLogo} />
        </div>
      )
    },
    { id: 'transferencia', label: 'Transferencia bancaria', renderLogo: () => (
        <img src="https://cdn-icons-png.flaticon.com/512/2721/2721195.png" alt="Transferencia" className={styles.paymentLogo} />
      )
    }
  ];

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmitAll)}>
      <h2>Detalles de pago</h2>
      
      <div className={styles.paymentCryptoWrapper}>
        <div className={styles.paymentOptions}>
          {paymentOptions.map(opt => (
            <div
              key={opt.id}
              role="button"
              tabIndex={0}
              aria-pressed={selectedMethod === opt.id}
              className={`${styles.paymentMethod} ${selectedMethod === opt.id ? styles.selected : ''}`}
              onClick={() => handleMethodChange(opt.id)}
              onKeyDown={(e) => handleKeySelect(e, opt.id)}
            >
              {opt.renderLogo()}
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {errors?.metodoPago && <span className={styles.error}>Por favor, selecciona un método de pago</span>}

      {/* Campos específicos según el método seleccionado */}
      {selectedMethod === 'tarjeta' && (
        <div className={styles.cardDetails}>
          <input {...register('numeroTarjeta', { required: true })} placeholder="Número de tarjeta" />
          <div className={styles.cardRow}>
            <input {...register('fechaExpiracion', { required: true })} placeholder="MM/YY" />
            <input {...register('cvv', { required: true })} placeholder="CVV" maxLength="4" />
          </div>
          <input {...register('titular', { required: true })} placeholder="Nombre del titular" />
        </div>
      )}

      {selectedMethod === 'crypto' && (
        <div className={styles.cryptoDetails}>
          <select {...register('cryptoType', { required: true })} onChange={(e) => setSelectedCrypto(e.target.value)}>
            <option value="BTC">Bitcoin (BTC)</option>
            <option value="ETH">Ethereum (ETH)</option>
            <option value="USDT">Tether (USDT)</option>
          </select>
          <div className={styles.walletAddress}>
            <p>Dirección de depósito:</p>
            <code>{selectedCrypto === 'BTC' ? '3Kz3c58ug8c3Q8RDzFVuvJYfnG5w72PV6H' : 
                  selectedCrypto === 'ETH' ? '0x742d35Cc6634C0532925a3b844Bc454e4438f44e' : 
                  '0x742d35Cc6634C0532925a3b844Bc454e4438f44e'}</code>
            <div className={styles.qrCode}>
              {/* Aquí podrías mostrar un QR generado dinámicamente */}
            </div>
          </div>
        </div>
      )}

      {selectedMethod === 'bizum' && (
        <div className={styles.bizumDetails}>
          <input {...register('telefono', { required: true })} placeholder="Número de teléfono" />
          <p className={styles.helper}>Introduce el número de teléfono asociado a tu Bizum</p>
        </div>
      )}

      {selectedMethod === 'transferencia' && (
        <div className={styles.transferDetails}>
          <div className={styles.bankInfo}>
            <p>Datos bancarios:</p>
            <p>IBAN: ES91 2100 0418 4502 0005 1332</p>
            <p>BIC/SWIFT: CAIXESBBXXX</p>
            <p>Beneficiario: Reto Fitness S.L.</p>
            <p>Concepto: RF-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between' }}>
        {onBack && (
          <button type="button" onClick={onBack} className={styles.secondaryButton}>
            Atrás
          </button>
        )}
        <button type="submit">
          {selectedMethod === 'bizum' ? 'Pagar con Bizum' :
           selectedMethod === 'tarjeta' ? 'Pagar con tarjeta' :
           selectedMethod === 'crypto' ? 'He realizado el pago' :
           selectedMethod === 'transferencia' ? 'Confirmar pedido' : 'Enviar'}
        </button>
      </div>
    </form>
  );
}

export default PaymentForm;
