import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  cameraOutline,
  checkmarkCircle,
  chevronBackOutline,
  locateOutline,
  locationOutline,
  pawOutline,
  shieldCheckmarkOutline,
  star,
  timeOutline,
} from 'ionicons/icons';
import { Geolocation } from '@capacitor/geolocation';
import { InteractiveMap } from '../components/InteractiveMap';
import { ActiveWalkSession, formatClp, Walker } from '../data/mockData';

interface ActiveWalkViewProps {
  selectedWalker: Walker;
  activeSession: ActiveWalkSession | null;
  onStartWalk: (session: ActiveWalkSession) => void;
  onAddReport: (reportText: string) => void;
  onFinishWalk: () => void;
  onBackToHome: () => void;
  onShowToast: (msg: string) => void;
}

export const ActiveWalkView: React.FC<ActiveWalkViewProps> = ({
  selectedWalker,
  activeSession,
  onStartWalk,
  onAddReport,
  onFinishWalk,
  onBackToHome,
  onShowToast,
}) => {
  const [selectedDuration, setSelectedDuration] = useState<60 | 30>(60);
  const [showAuditDetail, setShowAuditDetail] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    if (!activeSession) {
      setElapsedSec(0);
      return;
    }
    const updateTimer = () => {
      setElapsedSec(Math.max(0, Math.floor((Date.now() - activeSession.startedAt) / 1000)));
    };
    updateTimer();
    const interval = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(interval);
  }, [activeSession]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleBookWalk = async () => {
    setIsLocating(true);
    let coords: ActiveWalkSession['coords'] = {
      lat: -33.4311,
      lng: -70.6142,
      source: 'Simulado Providencia',
    };

    try {
      const pos = await Geolocation.getCurrentPosition({ timeout: 3500 });
      coords = {
        lat: Number(pos.coords.latitude.toFixed(5)),
        lng: Number(pos.coords.longitude.toFixed(5)),
        source: 'GPS',
      };
    } catch {
      // Fallback limpio en escritorio o si el usuario deniega permisos de geolocalizacion
    } finally {
      setIsLocating(false);
    }

    const priceClp =
      selectedDuration === 60 ? selectedWalker.price60Min : selectedWalker.price30Min;

    onStartWalk({
      walker: selectedWalker,
      serviceLabel: `Paseo de ${selectedDuration} minutos`,
      durationMin: selectedDuration,
      priceClp,
      startedAt: Date.now(),
      coords,
      reportsSent: [
        `Inicio de paseo confirmado con ${selectedWalker.name} en ${selectedWalker.comuna}.`,
      ],
    });
    onShowToast(`Paseo iniciado con ${selectedWalker.name}. Seguimiento GPS activo.`);
  };

  const handleSendPhotoReport = () => {
    const timeLabel = formatTimer(elapsedSec);
    onAddReport(`[${timeLabel}] Foto enviada: Bruno caminando tranquilo e hidratado en el parque.`);
    onShowToast('Reporte fotográfico registrado en la bitácora del paseo.');
  };

  // Vista de Paseo Activo en Vivo
  if (activeSession) {
    return (
      <IonPage>
        <IonHeader className="ion-no-border wtd-safe-header">
          <IonToolbar>
            <IonTitle style={{ fontWeight: 800, fontSize: '1rem' }}>Paseo activo en vivo</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <div className="wtd-doc-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, opacity: 0.9 }}>
                  PASEO EN CURSO · GPS ACTIVO
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>
                  {activeSession.walker.name}
                </div>
                <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>
                  {activeSession.serviceLabel} · {activeSession.walker.comuna}
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  padding: '10px 14px',
                  borderRadius: '14px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                  {formatTimer(elapsedSec)}
                </div>
                <div style={{ fontSize: '0.68rem', opacity: 0.9 }}>transcurrido</div>
              </div>
            </div>
          </div>

          <div className="wtd-card" style={{ padding: '12px' }}>
            <InteractiveMap
              walkers={[activeSession.walker]}
              onSelectWalker={() => {}}
              height={190}
              showRoute
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '10px',
                fontSize: '0.78rem',
                color: '#4f6d69',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <IonIcon icon={locateOutline} style={{ color: '#00796b' }} />
                Lat {activeSession.coords.lat}, Lng {activeSession.coords.lng}
              </span>
              <span className="wtd-verified-badge">{activeSession.coords.source}</span>
            </div>
          </div>

          <div className="wtd-card">
            <p className="wtd-section-kicker">BITÁCORA DEL PASEO</p>
            {activeSession.reportsSent.map((rep, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  padding: '6px 0',
                  fontSize: '0.84rem',
                  color: '#203d39',
                  borderBottom:
                    idx < activeSession.reportsSent.length - 1 ? '1px solid #edf4f3' : 'none',
                }}
              >
                <IonIcon
                  icon={checkmarkCircle}
                  style={{ color: '#00796b', fontSize: '1.05rem', marginTop: '2px', flexShrink: 0 }}
                />
                <span>{rep}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <IonButton fill="outline" shape="round" onClick={handleSendPhotoReport}>
              <IonIcon slot="start" icon={cameraOutline} />
              Enviar foto
            </IonButton>
            <IonButton color="primary" shape="round" onClick={onFinishWalk}>
              Finalizar paseo
            </IonButton>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  // Vista de Ficha del Paseador y Reserva (fiel a mockup Figma "Javiera Morales")
  return (
    <IonPage>
      <IonHeader className="ion-no-border wtd-safe-header">
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={onBackToHome}>
              <IonIcon icon={chevronBackOutline} />
              Inicio
            </IonButton>
          </IonButtons>
          <IonTitle style={{ fontWeight: 800, fontSize: '0.98rem' }}>Perfil del Paseador</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {/* Banner superior del paseador */}
        <div
          style={{
            background: `linear-gradient(135deg, ${selectedWalker.avatarBg} 0%, #004d40 100%)`,
            borderRadius: '18px',
            padding: '18px',
            color: '#ffffff',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
            <IonIcon icon={star} style={{ color: '#fbbf24' }} />
            <strong>{selectedWalker.rating.toFixed(1)}</strong>
            <span style={{ opacity: 0.9 }}>· {selectedWalker.walksCount} reseñas</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '12px',
            }}
          >
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em' }}>
                ● {selectedWalker.availableToday ? 'DISPONIBLE HOY' : 'PRÓXIMA DISPONIBILIDAD'}
              </div>
              <h2 style={{ margin: '4px 0', fontSize: '1.45rem', fontWeight: 800 }}>
                {selectedWalker.name}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.84rem' }}>
                <IonIcon icon={locationOutline} />
                <span>{selectedWalker.comuna}, Santiago</span>
              </div>
            </div>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                fontWeight: 800,
              }}
            >
              {selectedWalker.initials}
            </div>
          </div>
        </div>

        {/* Bloque de confianza conectado con WalkTheDog Admin */}
        <div
          className="wtd-card"
          style={{
            background: '#eef8f6',
            borderColor: '#b2dfdb',
            cursor: 'pointer',
          }}
          onClick={() => setShowAuditDetail((prev) => !prev)}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <IonIcon
              icon={shieldCheckmarkOutline}
              style={{ color: '#00796b', fontSize: '1.5rem', flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, color: '#00695c', fontSize: '0.92rem' }}>
                {selectedWalker.verified
                  ? 'Verificado por WalkTheDog'
                  : 'Verificación en revisión administrativa'}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#3b5c58' }}>
                Identidad y domicilio validados por administración
              </div>
            </div>
          </div>
          {showAuditDetail && (
            <div
              style={{
                marginTop: '10px',
                paddingTop: '10px',
                borderTop: '1px solid #cce7e3',
                fontSize: '0.78rem',
                color: '#254541',
              }}
            >
              <div>
                <strong>Fecha de validación:</strong> {selectedWalker.verifiedDate}
              </div>
              <div>
                <strong>Registro de auditoría:</strong> {selectedWalker.auditNote}
              </div>
            </div>
          )}
        </div>

        {/* Metricas */}
        <div className="wtd-card">
          <div className="wtd-stats-grid" style={{ margin: 0, border: 'none', padding: 0 }}>
            <div>
              <div className="wtd-stat-value">{selectedWalker.walksCount}</div>
              <div className="wtd-stat-label">Paseos</div>
            </div>
            <div>
              <div className="wtd-stat-value">{selectedWalker.experienceYears} años</div>
              <div className="wtd-stat-label">Experiencia</div>
            </div>
            <div>
              <div className="wtd-stat-value">{selectedWalker.repeatRate}%</div>
              <div className="wtd-stat-label">Repite</div>
            </div>
          </div>
        </div>

        {/* Biografia */}
        <div className="wtd-card">
          <h3 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 800 }}>
            Sobre {selectedWalker.name.split(' ')[0]}
          </h3>
          <p style={{ margin: 0, color: '#4c6965', fontSize: '0.88rem', lineHeight: 1.45 }}>
            {selectedWalker.bio}
          </p>
        </div>

        {/* Selector de servicio */}
        <h3 style={{ margin: '12px 0 8px 0', fontSize: '1rem', fontWeight: 800 }}>
          Elige un servicio
        </h3>

        <div
          className="wtd-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: selectedDuration === 60 ? '2px solid #00796b' : '1px solid #dce8e6',
            cursor: 'pointer',
          }}
          onClick={() => setSelectedDuration(60)}
        >
          <div className="wtd-logo-box" style={{ width: '44px', height: '44px' }}>
            <IonIcon icon={pawOutline} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>Paseo de 60 minutos</div>
            <div style={{ fontSize: '0.78rem', color: '#5b7571' }}>
              Incluye ruta GPS y reporte con fotos
            </div>
          </div>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#102a27' }}>
            {formatClp(selectedWalker.price60Min)}
          </div>
        </div>

        <div
          className="wtd-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: selectedDuration === 30 ? '2px solid #00796b' : '1px solid #dce8e6',
            cursor: 'pointer',
          }}
          onClick={() => setSelectedDuration(30)}
        >
          <div
            className="wtd-logo-box"
            style={{ width: '44px', height: '44px', background: '#e0f2f1', color: '#00796b' }}
          >
            <IonIcon icon={timeOutline} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>Paseo expreso de 30 minutos</div>
            <div style={{ fontSize: '0.78rem', color: '#5b7571' }}>
              Ideal para cachorros o perros senior
            </div>
          </div>
          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#102a27' }}>
            {formatClp(selectedWalker.price30Min)}
          </div>
        </div>

        <IonButton
          expand="block"
          shape="round"
          disabled={isLocating}
          onClick={handleBookWalk}
          style={{ height: '50px', fontWeight: 800, marginTop: '10px' }}
        >
          {isLocating
            ? 'Activando GPS...'
            : `Solicitar paseo · ${selectedWalker.nextSlot}`}
        </IonButton>
      </IonContent>
    </IonPage>
  );
};
