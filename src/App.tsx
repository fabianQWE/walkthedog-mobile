import React, { useEffect, useState } from 'react';
import {
  IonApp,
  IonBadge,
  IonIcon,
  IonLabel,
  IonTabBar,
  IonTabButton,
  IonToast,
  setupIonicReact,
} from '@ionic/react';
import {
  home,
  homeOutline,
  map,
  mapOutline,
  people,
  peopleOutline,
  person,
  personOutline,
} from 'ionicons/icons';
import {
  ActiveWalkSession,
  CommunityReview,
  INITIAL_HISTORY,
  INITIAL_LOST_PETS,
  INITIAL_PETS,
  INITIAL_REVIEWS,
  INITIAL_WALKERS,
  LostPetPost,
  PetProfile,
  UserSession,
  Walker,
  WalkHistoryItem,
} from './data/mockData';
import { LoginView } from './pages/LoginView';
import { HomeView } from './pages/HomeView';
import { ActiveWalkView } from './pages/ActiveWalkView';
import { CommunityView } from './pages/CommunityView';
import { ProfileView } from './pages/ProfileView';

setupIonicReact({
  animated: true,
});

type MainTab = 'home' | 'walk' | 'community' | 'profile';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [user, setUser] = useState<UserSession | null>(() =>
    loadStored<UserSession | null>('wtd_user', null)
  );
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [selectedWalker, setSelectedWalker] = useState<Walker>(INITIAL_WALKERS[0]);
  const [activeSession, setActiveSession] = useState<ActiveWalkSession | null>(null);

  const [lostPets, setLostPets] = useState<LostPetPost[]>(() =>
    loadStored<LostPetPost[]>('wtd_lost_pets', INITIAL_LOST_PETS)
  );
  const [reviews, setReviews] = useState<CommunityReview[]>(() =>
    loadStored<CommunityReview[]>('wtd_reviews', INITIAL_REVIEWS)
  );
  const [pets, setPets] = useState<PetProfile[]>(() =>
    loadStored<PetProfile[]>('wtd_pets', INITIAL_PETS)
  );
  const [history, setHistory] = useState<WalkHistoryItem[]>(() =>
    loadStored<WalkHistoryItem[]>('wtd_history', INITIAL_HISTORY)
  );
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    window.localStorage.setItem('wtd_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    window.localStorage.setItem('wtd_lost_pets', JSON.stringify(lostPets));
  }, [lostPets]);

  useEffect(() => {
    window.localStorage.setItem('wtd_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    window.localStorage.setItem('wtd_pets', JSON.stringify(pets));
  }, [pets]);

  useEffect(() => {
    window.localStorage.setItem('wtd_history', JSON.stringify(history));
  }, [history]);

  const handleSelectWalker = (walker: Walker) => {
    setSelectedWalker(walker);
    setActiveTab('walk');
  };

  const handleAddReport = (text: string) => {
    setActiveSession((prev) =>
      prev ? { ...prev, reportsSent: [text, ...prev.reportsSent] } : null
    );
  };

  const handleFinishWalk = () => {
    if (!activeSession) return;
    const now = new Date();
    const months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
    const completedItem: WalkHistoryItem = {
      id: `wh-${Date.now()}`,
      day: String(now.getDate()).padStart(2, '0'),
      month: months[now.getMonth()],
      walkerName: activeSession.walker.name,
      durationMin: activeSession.durationMin,
      comuna: activeSession.walker.comuna,
      priceClp: activeSession.priceClp,
      status: 'Completado',
    };
    setHistory((prev) => [completedItem, ...prev]);
    setActiveSession(null);
    setActiveTab('profile');
    setToastMsg('Paseo finalizado y registrado en tu historial.');
  };

  const handleLogout = () => {
    setActiveSession(null);
    setUser(null);
    setActiveTab('home');
    setToastMsg('Sesión cerrada correctamente.');
  };

  return (
    <div className="wtd-shell">
      <IonApp>
        {!user ? (
          <LoginView
            onLogin={(loggedUser) => {
              setUser(loggedUser);
              setActiveTab('home');
            }}
            onShowToast={setToastMsg}
          />
        ) : (
          <div className="wtd-app-layout">
            <div className="wtd-page-stage">
              {activeTab === 'home' && (
                <HomeView
                  walkers={INITIAL_WALKERS}
                  petName={pets[0]?.name || 'tu mascota'}
                  onSelectWalker={handleSelectWalker}
                  onShowToast={setToastMsg}
                />
              )}

              {activeTab === 'walk' && (
                <ActiveWalkView
                  selectedWalker={selectedWalker}
                  activeSession={activeSession}
                  onStartWalk={setActiveSession}
                  onAddReport={handleAddReport}
                  onFinishWalk={handleFinishWalk}
                  onBackToHome={() => setActiveTab('home')}
                  onShowToast={setToastMsg}
                />
              )}

              {activeTab === 'community' && (
                <CommunityView
                  posts={lostPets}
                  reviews={reviews}
                  userName={user.name}
                  onAddPost={(p) => setLostPets((prev) => [p, ...prev])}
                  onToggleLike={(id) =>
                    setLostPets((prev) =>
                      prev.map((item) =>
                        item.id === id
                          ? { ...item, liked: !item.liked }
                          : item
                      )
                    )
                  }
                  onAddReview={(rev) =>
                    setReviews((prev) => [rev, ...prev])
                  }
                  onShowToast={setToastMsg}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileView
                  user={user}
                  pets={pets}
                  history={history}
                  onAddPet={(pet) => setPets((prev) => [...prev, pet])}
                  onLogout={handleLogout}
                  onShowToast={setToastMsg}
                />
              )}
            </div>

            <IonTabBar className="wtd-bottom-tabs">
              <IonTabButton
                tab="home"
                selected={activeTab === 'home'}
                onClick={() => setActiveTab('home')}
              >
                <IonIcon
                  icon={activeTab === 'home' ? home : homeOutline}
                />
                <IonLabel>Inicio</IonLabel>
              </IonTabButton>

              <IonTabButton
                tab="walk"
                selected={activeTab === 'walk'}
                onClick={() => setActiveTab('walk')}
              >
                <IonIcon
                  icon={activeTab === 'walk' ? map : mapOutline}
                />
                <IonLabel>Paseo activo</IonLabel>
                {activeSession && <IonBadge color="primary">ON</IonBadge>}
              </IonTabButton>

              <IonTabButton
                tab="community"
                selected={activeTab === 'community'}
                onClick={() => setActiveTab('community')}
              >
                <IonIcon
                  icon={
                    activeTab === 'community' ? people : peopleOutline
                  }
                />
                <IonLabel>Comunidad</IonLabel>
              </IonTabButton>

              <IonTabButton
                tab="profile"
                selected={activeTab === 'profile'}
                onClick={() => setActiveTab('profile')}
              >
                <IonIcon
                  icon={activeTab === 'profile' ? person : personOutline}
                />
                <IonLabel>Perfil</IonLabel>
              </IonTabButton>
            </IonTabBar>
          </div>
        )}

        <IonToast
          isOpen={!!toastMsg}
          message={toastMsg}
          duration={2600}
          position="top"
          color="dark"
          onDidDismiss={() => setToastMsg('')}
        />
      </IonApp>
    </div>
  );
        

        <IonToast
          isOpen={!!toastMsg}
          message={toastMsg}
          duration={2600}
          position="top"
          color="dark"
          onDidDismiss={() => setToastMsg('')}
        />
      </IonApp>
    </div>
  );
};

export default App;
