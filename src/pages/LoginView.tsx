import React, { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonPage,
  IonToolbar,
} from '@ionic/react';
import {
  chevronForwardOutline,
  eyeOffOutline,
  eyeOutline,
  logoApple,
  logoGoogle,
  shieldCheckmarkOutline,
} from 'ionicons/icons';
import { UserSession } from '../data/mockData';

interface LoginViewProps {
  onLogin: (user: UserSession) => void;
  onShowToast: (msg: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin, onShowToast }) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [role, setRole] = useState<'Dueña de mascota' | 'Paseador'>('Dueña de mascota');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('camila@correo.cl');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Ingresa un correo electrónico válido (ej. nombre@correo.cl).');
      return;
    }
    if (password.trim().length < 4) {
      setErrorMsg('La contraseña debe tener al menos 4 caracteres.');
      return;
    }
    if (isRegisterMode && fullName.trim().length < 3) {
      setErrorMsg('Ingresa tu nombre completo para crear la cuenta.');
      return;
    }

    onLogin({
      name: isRegisterMode ? fullName.trim() : 'Camila Soto',
      email: email.trim(),
      role,
      comuna: 'Providencia',
      memberSince: isRegisterMode ? 'diciembre de 2026' : 'marzo de 2023',
      verifiedIdentity: true,
      verifiedAddress: true,
      verifiedPhone: true,
    });
    onShowToast(
      isRegisterMode
        ? 'Cuenta creada. Bienvenido/a a WalkTheDog Chile.'
        : 'Sesión iniciada correctamente.'
    );
  };

  const handleSocialLogin = (provider: 'Google' | 'Apple') => {
    onLogin({
      name: 'Camila Soto',
      email: `camila.${provider.toLowerCase()}@walkthedog.cl`,
      role,
      comuna: 'Providencia',
      memberSince: 'marzo de 2023',
      verifiedIdentity: true,
      verifiedAddress: true,
      verifiedPhone: true,
    });
    onShowToast(`Acceso verificado con ${provider}.`);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border wtd-safe-header">
        <IonToolbar>
          <div className="wtd-brand-row" slot="start">
            <div className="wtd-logo-box">
              <IonIcon icon={shieldCheckmarkOutline} />
            </div>
            <span className="wtd-brand-title">
              WalkThe<span>Dog</span>
            </span>
          </div>
          <span className="wtd-pill-cl" slot="end">
            Chile · CL
          </span>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div style={{ maxWidth: '400px', margin: '10px auto 0 auto' }}>
          <p className="wtd-section-kicker">
            {isRegisterMode ? 'NUEVA CUENTA' : 'BIENVENIDO/A DE NUEVO'}
          </p>
          <h1 className="wtd-hero-title" style={{ fontSize: '1.65rem', marginBottom: '6px' }}>
            {isRegisterMode ? 'Únete a WalkTheDog' : 'Hola, qué bueno verte'}
          </h1>
          <p style={{ color: '#53706c', fontSize: '0.92rem', marginTop: 0, marginBottom: '18px' }}>
            {isRegisterMode
              ? 'Crea tu perfil verificado para paseos seguros en tu comuna.'
              : 'Ingresa para seguir cuidando a tu mejor amigo.'}
          </p>

          {/* Selector de rol */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
            <button
              type="button"
              className={`wtd-filter-chip ${role === 'Dueña de mascota' ? 'active' : ''}`}
              style={{ justifyContent: 'center', padding: '10px' }}
              onClick={() => setRole('Dueña de mascota')}
            >
              Dueño/a de mascota
            </button>
            <button
              type="button"
              className={`wtd-filter-chip ${role === 'Paseador' ? 'active' : ''}`}
              style={{ justifyContent: 'center', padding: '10px' }}
              onClick={() => setRole('Paseador')}
            >
              Paseador verificado
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {isRegisterMode && (
              <div>
                <label className="wtd-field-label">Nombre completo</label>
                <div className="wtd-input-box">
                  <IonInput
                    value={fullName}
                    placeholder="Ej. Fabián Lanyon"
                    onIonInput={(e) => setFullName(String(e.detail.value ?? ''))}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="wtd-field-label">Correo electrónico</label>
              <div className="wtd-input-box">
                <IonInput
                  type="email"
                  value={email}
                  placeholder="nombre@correo.cl"
                  onIonInput={(e) => setEmail(String(e.detail.value ?? ''))}
                />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="wtd-field-label">Contraseña</label>
                {!isRegisterMode && (
                  <button
                    type="button"
                    onClick={() =>
                      onShowToast('Se envió un enlace de recuperación a tu correo registrado.')
                    }
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#00796b',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      marginBottom: '6px',
                    }}
                  >
                    Olvidé mi contraseña
                  </button>
                )}
              </div>
              <div
                className="wtd-input-box"
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <IonInput
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  placeholder="Ingresa tu contraseña"
                  onIonInput={(e) => setPassword(String(e.detail.value ?? ''))}
                />
                <button
                  type="button"
                  aria-label="Mostrar u ocultar contraseña"
                  onClick={() => setShowPassword((prev) => !prev)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#5b7571',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                  }}
                >
                  <IonIcon icon={showPassword ? eyeOffOutline : eyeOutline} />
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                style={{
                  background: '#fdecec',
                  color: '#b71c1c',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  marginBottom: '12px',
                }}
              >
                {errorMsg}
              </div>
            )}

            <IonButton
              type="submit"
              expand="block"
              shape="round"
              style={{ height: '48px', fontWeight: 700, marginTop: '6px' }}
            >
              {isRegisterMode ? 'Registrarme en WalkTheDog' : 'Iniciar sesión'}
              <IonIcon slot="end" icon={chevronForwardOutline} />
            </IonButton>

            <IonButton
              type="button"
              expand="block"
              fill="outline"
              shape="round"
              style={{ height: '46px', fontWeight: 700, marginTop: '10px' }}
              onClick={() => {
                setIsRegisterMode((prev) => !prev);
                setErrorMsg('');
              }}
            >
              {isRegisterMode ? 'Ya tengo cuenta — Iniciar sesión' : 'Crear una cuenta'}
            </IonButton>
          </form>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '18px 0 14px 0',
              color: '#738c88',
              fontSize: '0.8rem',
            }}
          >
            <div style={{ flex: 1, height: '1px', background: '#dce8e6' }} />
            <span>O continúa con</span>
            <div style={{ flex: 1, height: '1px', background: '#dce8e6' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <IonButton
              fill="outline"
              color="medium"
              shape="round"
              onClick={() => handleSocialLogin('Google')}
            >
              <IonIcon slot="start" icon={logoGoogle} />
              Google
            </IonButton>
            <IonButton
              fill="outline"
              color="medium"
              shape="round"
              onClick={() => handleSocialLogin('Apple')}
            >
              <IonIcon slot="start" icon={logoApple} />
              Apple
            </IonButton>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '18px',
              color: '#5b7571',
              fontSize: '0.78rem',
            }}
          >
            <IonIcon icon={shieldCheckmarkOutline} style={{ color: '#00796b', fontSize: '1rem' }} />
            <span>Tus datos están protegidos y nunca los compartiremos.</span>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};
