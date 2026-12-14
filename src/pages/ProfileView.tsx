import React, { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonModal,
  IonPage,
  IonProgressBar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  addOutline,
  checkmarkCircle,
  closeOutline,
  logOutOutline,
  pawOutline,
  phonePortraitOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';
import { formatClp, PetProfile, UserSession, WalkHistoryItem } from '../data/mockData';

interface ProfileViewProps {
  user: UserSession;
  pets: PetProfile[];
  history: WalkHistoryItem[];
  onAddPet: (pet: PetProfile) => void;
  onLogout: () => void;
  onShowToast: (msg: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  pets,
  history,
  onAddPet,
  onLogout,
  onShowToast,
}) => {
  const [isAddPetOpen, setIsAddPetOpen] = useState(false);
  const [newPetName, setNewPetName] = useState('');
  const [newPetBreed, setNewPetBreed] = useState('');
  const [newPetAge, setNewPetAge] = useState('');
  const [newPetWeight, setNewPetWeight] = useState('');

  const handleSavePet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPetName.trim()) {
      onShowToast('Ingresa el nombre de tu mascota.');
      return;
    }
    onAddPet({
      id: `pet-${Date.now()}`,
      name: newPetName.trim(),
      breed: newPetBreed.trim() || 'Mestizo',
      age: newPetAge.trim() || '2 años',
      weightKg: Number(newPetWeight) || 12,
    });
    setNewPetName('');
    setNewPetBreed('');
    setNewPetAge('');
    setNewPetWeight('');
    setIsAddPetOpen(false);
    onShowToast('Mascota agregada a tu perfil.');
  };

  const switchAdaptiveMode = (mode: 'ios' | 'md') => {
    const url = new URL(window.location.href);
    url.searchParams.set('ionic:mode', mode);
    window.location.href = url.toString();
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border wtd-safe-header">
        <IonToolbar>
          <div className="wtd-brand-row" slot="start">
            <div className="wtd-logo-box">
              <IonIcon icon={pawOutline} />
            </div>
            <span className="wtd-brand-title">Mi Perfil</span>
          </div>
          <IonButtons slot="end">
            <IonButton
              color="primary"
              onClick={() => onShowToast('Edición de perfil disponible para usuarios verificados.')}
            >
              Editar
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {/* Cabecera del usuario */}
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <div
            className="wtd-avatar"
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '22px',
              background: '#00695c',
              margin: '0 auto 10px auto',
              fontSize: '1.5rem',
            }}
          >
            {user.name
              .split(' ')
              .slice(0, 2)
              .map((n) => n[0])
              .join('')
              .toUpperCase()}
          </div>
          <h2 style={{ margin: '0 0 2px 0', fontSize: '1.35rem', fontWeight: 800 }}>{user.name}</h2>
          <div style={{ fontSize: '0.84rem', color: '#53706c' }}>
            {user.role} · {user.comuna}
          </div>
          <div
            style={{
              display: 'inline-block',
              marginTop: '6px',
              fontSize: '0.74rem',
              background: '#e6f0ee',
              color: '#46635f',
              padding: '4px 12px',
              borderRadius: '999px',
              fontWeight: 600,
            }}
          >
            Miembro desde {user.memberSince}
          </div>
        </div>

        {/* Tarjeta de verificacion documental */}
        <div className="wtd-doc-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.25rem',
              }}
            >
              <IonIcon icon={shieldCheckmarkOutline} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.07em', opacity: 0.9 }}>
                ESTADO DE VERIFICACIÓN DOCUMENTAL
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800 }}>Tu identidad está verificada</div>
            </div>
            <IonIcon icon={checkmarkCircle} style={{ fontSize: '1.4rem' }} />
          </div>

          <IonProgressBar
            value={1}
            style={{
              '--background': 'rgba(255,255,255,0.28)',
              '--progress-background': '#a7ffeb',
              height: '6px',
              borderRadius: '999px',
            }}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.74rem',
              marginTop: '8px',
              opacity: 0.95,
              fontWeight: 600,
            }}
          >
            <span>Identidad ✓</span>
            <span>Domicilio ✓</span>
            <span>Teléfono ✓</span>
          </div>
        </div>

        {/* Mis mascotas */}
        <div className="wtd-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800 }}>Mis mascotas</h3>
            <button
              type="button"
              onClick={() => setIsAddPetOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#00796b',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2px',
                cursor: 'pointer',
              }}
            >
              <IonIcon icon={addOutline} />
              Agregar
            </button>
          </div>

          {pets.map((pet, idx) => (
            <div
              key={pet.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 0',
                borderTop: idx > 0 ? '1px solid #edf4f3' : 'none',
              }}
            >
              <div
                className="wtd-logo-box"
                style={{ width: '48px', height: '48px', background: '#e0f2f1', color: '#00796b' }}
              >
                <IonIcon icon={pawOutline} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{pet.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#5b7571' }}>
                  {pet.breed} · {pet.age} · {pet.weightKg} kg
                </div>
                <div style={{ fontSize: '0.74rem', color: '#00796b', fontWeight: 700 }}>
                  ✓ Perfil completo
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Historial de paseos */}
        <div className="wtd-card">
          <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', fontWeight: 800 }}>
            Historial de paseos ({history.length})
          </h3>
          {history.map((item, idx) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 0',
                borderTop: idx > 0 ? '1px solid #edf4f3' : 'none',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '46px',
                  borderRadius: '12px',
                  background: '#edf7f5',
                  color: '#00695c',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <strong style={{ fontSize: '0.95rem', lineHeight: 1 }}>{item.day}</strong>
                <span style={{ fontSize: '0.66rem', fontWeight: 700 }}>{item.month}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  Paseo con {item.walkerName.split(' ')[0]}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#5b7571' }}>
                  {item.durationMin} min · {item.comuna}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{formatClp(item.priceClp)}</div>
                <div style={{ fontSize: '0.72rem', color: '#00796b', fontWeight: 700 }}>
                  {item.status}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demostracion de Adaptive Styling iOS / Android (Ionic Framework) */}
        <div className="wtd-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <IonIcon icon={phonePortraitOutline} style={{ color: '#00796b' }} />
            <strong style={{ fontSize: '0.88rem' }}>Vista híbrida Ionic (Adaptive Styling)</strong>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <IonButton size="small" fill="outline" shape="round" onClick={() => switchAdaptiveMode('ios')}>
              Modo iOS
            </IonButton>
            <IonButton size="small" fill="outline" shape="round" onClick={() => switchAdaptiveMode('md')}>
              Modo Android
            </IonButton>
          </div>
        </div>

        <IonButton
          expand="block"
          fill="outline"
          color="danger"
          shape="round"
          onClick={onLogout}
          style={{ marginBottom: '20px' }}
        >
          <IonIcon slot="start" icon={logOutOutline} />
          Cerrar sesión
        </IonButton>

        {/* Modal Agregar Mascota */}
        <IonModal isOpen={isAddPetOpen} onDidDismiss={() => setIsAddPetOpen(false)}>
          <IonHeader className="wtd-safe-header">
            <IonToolbar>
              <IonTitle>Agregar mascota</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setIsAddPetOpen(false)}>
                  <IonIcon icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <form onSubmit={handleSavePet}>
              <label className="wtd-field-label">Nombre *</label>
              <div className="wtd-input-box">
                <IonInput
                  value={newPetName}
                  placeholder="Ej. Nieve"
                  onIonInput={(e) => setNewPetName(String(e.detail.value ?? ''))}
                />
              </div>
              <label className="wtd-field-label">Raza</label>
              <div className="wtd-input-box">
                <IonInput
                  value={newPetBreed}
                  placeholder="Ej. Samoyedo"
                  onIonInput={(e) => setNewPetBreed(String(e.detail.value ?? ''))}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label className="wtd-field-label">Edad</label>
                  <div className="wtd-input-box">
                    <IonInput
                      value={newPetAge}
                      placeholder="Ej. 3 años"
                      onIonInput={(e) => setNewPetAge(String(e.detail.value ?? ''))}
                    />
                  </div>
                </div>
                <div>
                  <label className="wtd-field-label">Peso (kg)</label>
                  <div className="wtd-input-box">
                    <IonInput
                      type="number"
                      value={newPetWeight}
                      placeholder="Ej. 22"
                      onIonInput={(e) => setNewPetWeight(String(e.detail.value ?? ''))}
                    />
                  </div>
                </div>
              </div>
              <IonButton type="submit" expand="block" shape="round" style={{ marginTop: '12px' }}>
                Guardar mascota
              </IonButton>
            </form>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};
