import React, { useMemo, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonModal,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  chevronForwardOutline,
  closeOutline,
  locationOutline,
  notificationsOutline,
  pawOutline,
  shieldCheckmarkOutline,
  star,
} from 'ionicons/icons';
import { InteractiveMap } from '../components/InteractiveMap';
import { COVERAGE_ZONES, formatClp, Walker } from '../data/mockData';

interface HomeViewProps {
  walkers: Walker[];
  petName: string;
  onSelectWalker: (walker: Walker) => void;
  onShowToast: (msg: string) => void;
}

type FilterType = 'all' | 'verified' | 'top' | 'near';

export const HomeView: React.FC<HomeViewProps> = ({
  walkers,
  petName,
  onSelectWalker,
  onShowToast,
}) => {
  const [searchText, setSearchText] = useState('Providencia');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const filteredWalkers = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return walkers
      .filter((w) => {
        const matchesQuery =
          !query ||
          w.comuna.toLowerCase().includes(query) ||
          w.name.toLowerCase().includes(query);
        if (!matchesQuery) return false;
        if (activeFilter === 'verified') return w.verified;
        if (activeFilter === 'top') return w.rating >= 4.8;
        if (activeFilter === 'near') return w.distanceKm <= 2.0;
        return true;
      })
      .sort((a, b) => (activeFilter === 'near' ? a.distanceKm - b.distanceKm : b.rating - a.rating));
  }, [walkers, searchText, activeFilter]);

  const currentZone = COVERAGE_ZONES.find(
    (z) => z.name.toLowerCase() === searchText.trim().toLowerCase()
  );

  return (
    <IonPage>
      <IonHeader className="ion-no-border wtd-safe-header">
        <IonToolbar>
          <div className="wtd-brand-row" slot="start">
            <div className="wtd-logo-box">
              <IonIcon icon={pawOutline} />
            </div>
            <span className="wtd-brand-title">
              WalkThe<span>Dog</span>
            </span>
          </div>
          <IonButtons slot="end">
            <IonButton
              aria-label="Notificaciones"
              onClick={() =>
                onShowToast(
                  'Sin alertas nuevas. 3 paseadores verificados disponibles hoy en Providencia y Ñuñoa.'
                )
              }
            >
              <IonIcon icon={notificationsOutline} style={{ color: '#102a27' }} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {/* Buscador por comuna */}
        <IonSearchbar
          value={searchText}
          placeholder="Buscar comuna (Providencia, Ñuñoa, Las Condes...)"
          debounce={100}
          onIonInput={(e) => setSearchText(String(e.detail.value ?? ''))}
          onIonClear={() => setSearchText('')}
          style={{
            '--background': '#ffffff',
            '--border-radius': '14px',
            '--box-shadow': '0 2px 10px rgba(16,42,39,0.06)',
            padding: '0 0 8px 0',
          }}
        />

        {/* Chips de filtro */}
        <div className="wtd-chip-row">
          <button
            type="button"
            className={`wtd-filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            Todos
          </button>
          <button
            type="button"
            className={`wtd-filter-chip ${activeFilter === 'verified' ? 'active' : ''}`}
            onClick={() => setActiveFilter('verified')}
          >
            <IonIcon icon={shieldCheckmarkOutline} />
            Verificados
          </button>
          <button
            type="button"
            className={`wtd-filter-chip ${activeFilter === 'top' ? 'active' : ''}`}
            onClick={() => setActiveFilter('top')}
          >
            Mejor evaluados
          </button>
          <button
            type="button"
            className={`wtd-filter-chip ${activeFilter === 'near' ? 'active' : ''}`}
            onClick={() => setActiveFilter('near')}
          >
            Cerca de mí
          </button>
        </div>

        {/* Saludo contextual */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '6px',
            marginBottom: '12px',
          }}
        >
          <div>
            <p className="wtd-section-kicker">
              PASEADORES EN {(searchText.trim() || 'SANTIAGO').toUpperCase()}
            </p>
            <h2 className="wtd-hero-title" style={{ marginBottom: 0 }}>
              Personas de confianza
              <br />
              para <span>{petName}</span>.
            </h2>
          </div>
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              background: '#e0f2f1',
              color: '#00796b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              border: '2px solid #ffffff',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
          >
            <IonIcon icon={pawOutline} />
          </div>
        </div>

        {/* Tarjeta de mapa interactivo */}
        <div className="wtd-card" style={{ padding: '12px' }}>
          <InteractiveMap
            walkers={filteredWalkers.length ? filteredWalkers : walkers}
            onSelectWalker={onSelectWalker}
            height={165}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '10px',
              fontSize: '0.8rem',
            }}
          >
            <span style={{ color: '#4f6d69', fontWeight: 600 }}>
              <span className="wtd-live-dot" />
              {filteredWalkers.length} paseadores disponibles
              {currentZone ? ` · Cupo máx. ${currentZone.maxDogsPerWalk} perros` : ''}
            </span>
            <button
              type="button"
              onClick={() => setIsMapModalOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#00796b',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Ver mapa completo
            </button>
          </div>
        </div>

        {/* Listado de paseadores */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            margin: '14px 0 8px 0',
          }}
        >
          <div>
            <p className="wtd-section-kicker">CERCA DE TI</p>
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800 }}>
              Paseadores verificados
            </h3>
          </div>
          {searchText && (
            <button
              type="button"
              onClick={() => {
                setSearchText('');
                setActiveFilter('all');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#00796b',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Ver todos
            </button>
          )}
        </div>

        {filteredWalkers.length === 0 ? (
          <div className="wtd-card" style={{ textAlign: 'center', padding: '24px' }}>
            <p style={{ margin: '0 0 10px 0', color: '#53706c', fontWeight: 600 }}>
              No hay paseadores para "{searchText}" con el filtro actual.
            </p>
            <IonButton
              size="small"
              fill="outline"
              shape="round"
              onClick={() => {
                setSearchText('');
                setActiveFilter('all');
              }}
            >
              Mostrar todas las comunas
            </IonButton>
          </div>
        ) : (
          filteredWalkers.map((walker) => (
            <div
              key={walker.id}
              className="wtd-card wtd-walker-card"
              onClick={() => onSelectWalker(walker)}
            >
              <div className="wtd-avatar" style={{ background: walker.avatarBg }}>
                {walker.initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#102a27' }}>
                  {walker.name}
                </div>
                <div style={{ margin: '4px 0' }}>
                  {walker.verified ? (
                    <span className="wtd-verified-badge">
                      <IonIcon icon={shieldCheckmarkOutline} />
                      Verificado por WalkTheDog
                    </span>
                  ) : (
                    <span
                      className="wtd-verified-badge"
                      style={{ background: '#fff3e0', color: '#b45309' }}
                    >
                      En auditoría documental
                    </span>
                  )}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.78rem',
                    color: '#4f6d69',
                  }}
                >
                  <IonIcon icon={star} style={{ color: '#f59e0b' }} />
                  <strong>{walker.rating.toFixed(1)}</strong>
                  <span>({walker.walksCount} paseos)</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.76rem',
                    color: '#607d79',
                    marginTop: '2px',
                  }}
                >
                  <IonIcon icon={locationOutline} />
                  <span>
                    {walker.comuna} · a {walker.distanceKm} km
                  </span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#102a27' }}>
                  {formatClp(walker.price60Min)}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#607d79' }}>por paseo</div>
                <IonIcon
                  icon={chevronForwardOutline}
                  style={{ color: '#00796b', marginTop: '6px', fontSize: '1.1rem' }}
                />
              </div>
            </div>
          ))
        )}

        {/* Modal Mapa Completo */}
        <IonModal isOpen={isMapModalOpen} onDidDismiss={() => setIsMapModalOpen(false)}>
          <IonHeader className="wtd-safe-header">
            <IonToolbar>
              <IonTitle>Mapa de Cobertura</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setIsMapModalOpen(false)}>
                  <IonIcon icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <p style={{ marginTop: 0, color: '#53706c', fontSize: '0.88rem' }}>
              Toca un pin para revisar la ficha y verificación documental del paseador.
            </p>
            <InteractiveMap
              walkers={walkers}
              onSelectWalker={(w) => {
                setIsMapModalOpen(false);
                onSelectWalker(w);
              }}
              height={340}
            />
            <div className="wtd-card" style={{ marginTop: '14px' }}>
              <p className="wtd-section-kicker">ZONAS SINCRONIZADAS CON WALKTHEDOG ADMIN</p>
              {COVERAGE_ZONES.map((z) => (
                <div
                  key={z.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '6px 0',
                    borderBottom: '1px solid #edf4f3',
                    fontSize: '0.86rem',
                  }}
                >
                  <strong>{z.name}</strong>
                  <span style={{ color: '#00796b', fontWeight: 600 }}>
                    Cupo máx: {z.maxDogsPerWalk} perros/paseo
                  </span>
                </div>
              ))}
            </div>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};
