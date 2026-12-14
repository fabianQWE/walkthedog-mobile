import React, { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonLabel,
  IonModal,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  addOutline,
  callOutline,
  closeOutline,
  heart,
  heartOutline,
  locationOutline,
  pawOutline,
  star,
} from 'ionicons/icons';
import { CommunityReview, COVERAGE_ZONES, LostPetPost } from '../data/mockData';

interface CommunityViewProps {
  posts: LostPetPost[];
  reviews: CommunityReview[];
  userName: string;
  onAddPost: (post: LostPetPost) => void;
  onToggleLike: (id: string) => void;
  onAddReview: (review: CommunityReview) => void;
  onShowToast: (msg: string) => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  posts,
  reviews,
  userName,
  onAddPost,
  onToggleLike,
  onAddReview,
  onShowToast,
}) => {
  const [segment, setSegment] = useState<'lost' | 'forum'>('lost');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [detailPost, setDetailPost] = useState<LostPetPost | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Estado formulario de mascota perdida
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petStatus, setPetStatus] = useState<'PERDIDA' | 'ENCONTRADO'>('PERDIDA');
  const [petLocation, setPetLocation] = useState('');
  const [petComuna, setPetComuna] = useState('Providencia');
  const [petDesc, setPetDesc] = useState('');

  // Estado formulario de resena
  const [revWalker, setRevWalker] = useState('Javiera Morales');
  const [revComment, setRevComment] = useState('');

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petName.trim() || !petLocation.trim()) {
      onShowToast('Completa al menos el nombre de la mascota y la ubicación.');
      return;
    }

    const newPost: LostPetPost = {
      id: `lp-${Date.now()}`,
      name: petName.trim(),
      breed: petBreed.trim() || 'Mestizo',
      age: petAge.trim() || 'Edad no indicada',
      status: petStatus,
      location: `${petLocation.trim()}, ${petComuna}`,
      comuna: petComuna,
      reportedAgo: 'Hace un momento',
      description: petDesc.trim() || 'Sin observaciones adicionales.',
      contactPhone: '+56 9 9000 1234',
      accentBg: petStatus === 'PERDIDA' ? '#FDECEC' : '#E6F4F1',
    };

    onAddPost(newPost);
    setPetName('');
    setPetBreed('');
    setPetAge('');
    setPetLocation('');
    setPetDesc('');
    setIsReportModalOpen(false);
    onShowToast(`Alerta publicada en el muro comunitario para ${newPost.name}.`);
  };

  const handlePublishReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (revComment.trim().length < 6) {
      onShowToast('Escribe un breve comentario sobre tu experiencia.');
      return;
    }
    onAddReview({
      id: `rev-${Date.now()}`,
      author: userName,
      walkerName: revWalker,
      comuna: 'Providencia',
      rating: 5,
      date: 'Hoy',
      comment: revComment.trim(),
    });
    setRevComment('');
    setIsReviewModalOpen(false);
    onShowToast('Reseña publicada en el foro de reputación.');
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border wtd-safe-header">
        <IonToolbar>
          <div className="wtd-brand-row" slot="start">
            <div className="wtd-logo-box">
              <IonIcon icon={pawOutline} />
            </div>
            <span className="wtd-brand-title">Comunidad</span>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div
          style={{
            background: '#edf7f5',
            borderRadius: '18px',
            padding: '16px',
            marginBottom: '14px',
          }}
        >
          <h2 className="wtd-hero-title" style={{ marginBottom: '4px' }}>
            Nos cuidamos
            <br />
            entre todos.
          </h2>
          <p style={{ margin: 0, color: '#53706c', fontSize: '0.88rem' }}>
            Una comunidad que deja huella.
          </p>
        </div>

        <IonSegment
          value={segment}
          onIonChange={(e) => setSegment((e.detail.value as 'lost' | 'forum') || 'lost')}
          style={{ marginBottom: '16px', '--background': '#e6f0ee' }}
        >
          <IonSegmentButton value="lost">
            <IonLabel>Mascotas perdidas</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="forum">
            <IonLabel>Foro de reputación</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {segment === 'lost' ? (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <div>
                <p className="wtd-section-kicker">MURO DE MASCOTAS PERDIDAS</p>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                  Ayúdalos a volver
                </h3>
              </div>
              <IonButton
                size="small"
                shape="round"
                onClick={() => setIsReportModalOpen(true)}
              >
                <IonIcon slot="start" icon={addOutline} />
                Reportar
              </IonButton>
            </div>

            {posts.map((post) => (
              <div key={post.id} className="wtd-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div
                  style={{
                    height: '126px',
                    background: post.accentBg,
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    className={`wtd-status-pill ${post.status === 'PERDIDA' ? 'lost' : 'found'}`}
                    style={{ position: 'absolute', top: '12px', left: '12px' }}
                  >
                    {post.status}
                  </span>
                  <div style={{ textAlign: 'center', color: '#284b47' }}>
                    <IonIcon icon={pawOutline} style={{ fontSize: '2.5rem', opacity: 0.7 }} />
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, opacity: 0.8 }}>
                      {post.breed}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '14px 16px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                        {post.name}
                      </h4>
                      <div style={{ fontSize: '0.82rem', color: '#5b7571' }}>
                        {post.breed} · {post.age}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="Guardar publicación"
                      onClick={() => onToggleLike(post.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '1.35rem',
                        color: post.liked ? '#c62828' : '#78909c',
                        cursor: 'pointer',
                      }}
                    >
                      <IonIcon icon={post.liked ? heart : heartOutline} />
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      marginTop: '8px',
                      fontSize: '0.82rem',
                      color: '#284b47',
                    }}
                  >
                    <IonIcon icon={locationOutline} style={{ color: '#00796b' }} />
                    <span>
                      Vista por última vez en <strong>{post.location}</strong>
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '12px',
                      paddingTop: '10px',
                      borderTop: '1px solid #edf4f3',
                      fontSize: '0.8rem',
                    }}
                  >
                    <span style={{ color: '#6b8480' }}>{post.reportedAgo}</span>
                    <button
                      type="button"
                      onClick={() => setDetailPost(post)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#00796b',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Ver detalles ›
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <div>
                <p className="wtd-section-kicker">EXPERIENCIAS VERIFICADAS</p>
                <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800 }}>
                  Foro de reputación
                </h3>
              </div>
              <IonButton
                size="small"
                shape="round"
                onClick={() => setIsReviewModalOpen(true)}
              >
                <IonIcon slot="start" icon={addOutline} />
                Opinar
              </IonButton>
            </div>

            {reviews.map((rev) => (
              <div key={rev.id} className="wtd-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '6px',
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '0.94rem' }}>{rev.author}</strong>
                    <div style={{ fontSize: '0.76rem', color: '#5b7571' }}>
                      sobre <strong>{rev.walkerName}</strong> · {rev.comuna}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#f59e0b' }}>
                    <IonIcon icon={star} />
                    <strong style={{ color: '#102a27', fontSize: '0.85rem' }}>
                      {rev.rating}.0
                    </strong>
                  </div>
                </div>
                <p style={{ margin: '6px 0', fontSize: '0.86rem', color: '#33524e', lineHeight: 1.4 }}>
                  {rev.comment}
                </p>
                <div style={{ fontSize: '0.74rem', color: '#78908c' }}>{rev.date}</div>
              </div>
            ))}
          </>
        )}

        {/* Modal Reportar Mascota Perdida */}
        <IonModal isOpen={isReportModalOpen} onDidDismiss={() => setIsReportModalOpen(false)}>
          <IonHeader className="wtd-safe-header">
            <IonToolbar>
              <IonTitle>Reportar mascota</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setIsReportModalOpen(false)}>
                  <IonIcon icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <form onSubmit={handlePublishPost}>
              <label className="wtd-field-label">Estado del aviso</label>
              <div className="wtd-input-box">
                <IonSelect
                  value={petStatus}
                  onIonChange={(e) =>
                    setPetStatus((e.detail.value as 'PERDIDA' | 'ENCONTRADO') || 'PERDIDA')
                  }
                >
                  <IonSelectOption value="PERDIDA">Mascota perdida</IonSelectOption>
                  <IonSelectOption value="ENCONTRADO">Mascota encontrada</IonSelectOption>
                </IonSelect>
              </div>

              <label className="wtd-field-label">Nombre de la mascota *</label>
              <div className="wtd-input-box">
                <IonInput
                  value={petName}
                  placeholder="Ej. Max"
                  onIonInput={(e) => setPetName(String(e.detail.value ?? ''))}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label className="wtd-field-label">Raza</label>
                  <div className="wtd-input-box">
                    <IonInput
                      value={petBreed}
                      placeholder="Ej. Samoyedo"
                      onIonInput={(e) => setPetBreed(String(e.detail.value ?? ''))}
                    />
                  </div>
                </div>
                <div>
                  <label className="wtd-field-label">Edad</label>
                  <div className="wtd-input-box">
                    <IonInput
                      value={petAge}
                      placeholder="Ej. 3 años"
                      onIonInput={(e) => setPetAge(String(e.detail.value ?? ''))}
                    />
                  </div>
                </div>
              </div>

              <label className="wtd-field-label">Comuna</label>
              <div className="wtd-input-box">
                <IonSelect
                  value={petComuna}
                  onIonChange={(e) => setPetComuna(String(e.detail.value ?? 'Providencia'))}
                >
                  {COVERAGE_ZONES.map((z) => (
                    <IonSelectOption key={z.id} value={z.name}>
                      {z.name}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </div>

              <label className="wtd-field-label">Última ubicación vista *</label>
              <div className="wtd-input-box">
                <IonInput
                  value={petLocation}
                  placeholder="Ej. Parque Bustamante"
                  onIonInput={(e) => setPetLocation(String(e.detail.value ?? ''))}
                />
              </div>

              <label className="wtd-field-label">Descripción / señas particulares</label>
              <div className="wtd-input-box">
                <IonTextarea
                  rows={3}
                  value={petDesc}
                  placeholder="Color de collar, comportamiento, detalles útiles..."
                  onIonInput={(e) => setPetDesc(String(e.detail.value ?? ''))}
                />
              </div>

              <IonButton type="submit" expand="block" shape="round" style={{ marginTop: '12px' }}>
                Publicar en el muro
              </IonButton>
            </form>
          </IonContent>
        </IonModal>

        {/* Modal Detalle de Mascota Perdida */}
        <IonModal isOpen={!!detailPost} onDidDismiss={() => setDetailPost(null)}>
          <IonHeader className="wtd-safe-header">
            <IonToolbar>
              <IonTitle>Detalle de aviso</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setDetailPost(null)}>
                  <IonIcon icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          {detailPost && (
            <IonContent className="ion-padding">
              <div className="wtd-card">
                <span
                  className={`wtd-status-pill ${detailPost.status === 'PERDIDA' ? 'lost' : 'found'}`}
                >
                  {detailPost.status}
                </span>
                <h2 style={{ margin: '10px 0 4px 0', fontWeight: 800 }}>{detailPost.name}</h2>
                <p style={{ margin: '0 0 12px 0', color: '#5b7571' }}>
                  {detailPost.breed} · {detailPost.age} · {detailPost.reportedAgo}
                </p>
                <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem' }}>
                  <strong>Ubicación:</strong> {detailPost.location}
                </p>
                <p style={{ margin: '0 0 14px 0', fontSize: '0.9rem', lineHeight: 1.45 }}>
                  {detailPost.description}
                </p>
                <IonButton
                  expand="block"
                  shape="round"
                  onClick={() => {
                    onShowToast(`Avistamiento notificado al contacto ${detailPost.contactPhone}.`);
                    setDetailPost(null);
                  }}
                >
                  <IonIcon slot="start" icon={callOutline} />
                  Reportar avistamiento ({detailPost.contactPhone})
                </IonButton>
              </div>
            </IonContent>
          )}
        </IonModal>

        {/* Modal Nueva Resena */}
        <IonModal isOpen={isReviewModalOpen} onDidDismiss={() => setIsReviewModalOpen(false)}>
          <IonHeader className="wtd-safe-header">
            <IonToolbar>
              <IonTitle>Nueva reseña</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setIsReviewModalOpen(false)}>
                  <IonIcon icon={closeOutline} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <form onSubmit={handlePublishReview}>
              <label className="wtd-field-label">Paseador evaluado</label>
              <div className="wtd-input-box">
                <IonSelect
                  value={revWalker}
                  onIonChange={(e) => setRevWalker(String(e.detail.value ?? 'Javiera Morales'))}
                >
                  <IonSelectOption value="Javiera Morales">Javiera Morales</IonSelectOption>
                  <IonSelectOption value="Matías Rojas">Matías Rojas</IonSelectOption>
                  <IonSelectOption value="Sofía Contreras">Sofía Contreras</IonSelectOption>
                </IonSelect>
              </div>

              <label className="wtd-field-label">Tu experiencia</label>
              <div className="wtd-input-box">
                <IonTextarea
                  rows={4}
                  value={revComment}
                  placeholder="Cuéntale a la comunidad cómo fue el paseo..."
                  onIonInput={(e) => setRevComment(String(e.detail.value ?? ''))}
                />
              </div>

              <IonButton type="submit" expand="block" shape="round" style={{ marginTop: '12px' }}>
                Publicar reseña
              </IonButton>
            </form>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};
