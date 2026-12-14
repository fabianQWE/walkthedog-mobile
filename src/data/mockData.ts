export interface ZoneCoverage {
  id: number;
  name: string;
  maxDogsPerWalk: number; // Sincronizado con Categories.minimum_age de WalkTheDog Admin (Django)
}

export interface Walker {
  id: number;
  name: string;
  initials: string;
  avatarBg: string;
  comuna: string;
  distanceKm: number;
  rating: number;
  walksCount: number;
  experienceYears: number;
  repeatRate: number;
  price60Min: number;
  price30Min: number;
  verified: boolean;
  verifiedDate: string; // Sincronizado con Movies.release_date de Django Admin
  auditNote: string; // Sincronizado con Movies.description de Django Admin
  availableToday: boolean;
  nextSlot: string;
  bio: string;
  mapX: number; // Coordenada % en mapa interactivo
  mapY: number;
}

export interface LostPetPost {
  id: string;
  name: string;
  breed: string;
  age: string;
  status: 'PERDIDA' | 'ENCONTRADO';
  location: string;
  comuna: string;
  reportedAgo: string;
  description: string;
  contactPhone: string;
  accentBg: string;
  liked?: boolean;
}

export interface CommunityReview {
  id: string;
  author: string;
  walkerName: string;
  comuna: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PetProfile {
  id: string;
  name: string;
  breed: string;
  age: string;
  weightKg: number;
}

export interface WalkHistoryItem {
  id: string;
  day: string;
  month: string;
  walkerName: string;
  durationMin: number;
  comuna: string;
  priceClp: number;
  status: 'Completado';
}

export interface ActiveWalkSession {
  walker: Walker;
  serviceLabel: string;
  durationMin: number;
  priceClp: number;
  startedAt: number;
  coords: { lat: number; lng: number; source: 'GPS' | 'Simulado Providencia' };
  reportsSent: string[];
}

export interface UserSession {
  name: string;
  email: string;
  role: 'Dueña de mascota' | 'Dueño de mascota' | 'Paseador';
  comuna: string;
  memberSince: string;
  verifiedIdentity: boolean;
  verifiedAddress: boolean;
  verifiedPhone: boolean;
}

export const COVERAGE_ZONES: ZoneCoverage[] = [
  { id: 1, name: 'Providencia', maxDogsPerWalk: 4 },
  { id: 2, name: 'Ñuñoa', maxDogsPerWalk: 3 },
  { id: 3, name: 'Las Condes', maxDogsPerWalk: 4 },
  { id: 4, name: 'Santiago Centro', maxDogsPerWalk: 2 },
];

export const INITIAL_WALKERS: Walker[] = [
  {
    id: 1,
    name: 'Javiera Morales',
    initials: 'JM',
    avatarBg: '#00796B',
    comuna: 'Providencia',
    distanceKm: 1.2,
    rating: 4.9,
    walksCount: 128,
    experienceYears: 4,
    repeatRate: 98,
    price60Min: 8500,
    price30Min: 5500,
    verified: true,
    verifiedDate: '2026-11-10',
    auditNote: 'Cédula de Identidad y comprobante de domicilio auditados en WalkTheDog Admin.',
    availableToday: true,
    nextSlot: 'Hoy, 17:30',
    bio: 'Amante de los animales y paseadora certificada en primeros auxilios caninos. Experiencia con perros grandes y cachorros en parques de Providencia.',
    mapX: 52,
    mapY: 44,
  },
  {
    id: 2,
    name: 'Matías Rojas',
    initials: 'MR',
    avatarBg: '#00695C',
    comuna: 'Providencia',
    distanceKm: 1.8,
    rating: 4.8,
    walksCount: 94,
    experienceYears: 3,
    repeatRate: 95,
    price60Min: 7500,
    price30Min: 4900,
    verified: true,
    verifiedDate: '2026-11-12',
    auditNote: 'Identidad, antecedentes y domicilio verificados por administración.',
    availableToday: true,
    nextSlot: 'Hoy, 18:00',
    bio: 'Estudiante de medicina veterinaria con experiencia en paseos individuales y grupales controlados (máximo 4 perros por zona).',
    mapX: 24,
    mapY: 66,
  },
  {
    id: 3,
    name: 'Sofía Contreras',
    initials: 'SC',
    avatarBg: '#004D40',
    comuna: 'Ñuñoa',
    distanceKm: 2.4,
    rating: 5.0,
    walksCount: 152,
    experienceYears: 5,
    repeatRate: 99,
    price60Min: 9000,
    price30Min: 5900,
    verified: true,
    verifiedDate: '2026-11-08',
    auditNote: 'Documentación completa aprobada y renovada en portal web Django.',
    availableToday: true,
    nextSlot: 'Hoy, 16:45',
    bio: 'Especialista en perros senior y razas con alta energía. Reporte fotográfico en vivo y seguimiento GPS continuo durante toda la ruta.',
    mapX: 74,
    mapY: 28,
  },
  {
    id: 4,
    name: 'Diego Fuentes',
    initials: 'DF',
    avatarBg: '#37474F',
    comuna: 'Las Condes',
    distanceKm: 3.1,
    rating: 4.6,
    walksCount: 31,
    experienceYears: 1,
    repeatRate: 91,
    price60Min: 8000,
    price30Min: 5000,
    verified: false,
    verifiedDate: 'Pendiente',
    auditNote: 'En cola de validación documental en WalkTheDog Admin.',
    availableToday: true,
    nextSlot: 'Mañana, 09:30',
    bio: 'Paseador responsable en sector El Golf y Parque Araucano. Documentación enviada para verificación de identidad.',
    mapX: 82,
    mapY: 64,
  },
];

export const INITIAL_LOST_PETS: LostPetPost[] = [
  {
    id: 'lp-1',
    name: 'Luna',
    breed: 'Golden Retriever',
    age: '3 años',
    status: 'PERDIDA',
    location: 'Plaza Las Lilas, Providencia',
    comuna: 'Providencia',
    reportedAgo: 'Hace 2 horas',
    description: 'Lleva collar color verde agua con placa metálica. Muy dócil, responde a su nombre.',
    contactPhone: '+56 9 8412 0091',
    accentBg: '#FDECEC',
  },
  {
    id: 'lp-2',
    name: 'Toby',
    breed: 'Mestizo mediano',
    age: '5 años',
    status: 'ENCONTRADO',
    location: 'Parque Inés de Suárez, Ñuñoa',
    comuna: 'Ñuñoa',
    reportedAgo: 'Hace 4 horas',
    description: 'Encontrado cerca de la entrada de Pocuro con arnés azul. Se encuentra resguardado en veterinaria local.',
    contactPhone: '+56 9 7731 4520',
    accentBg: '#E6F4F1',
  },
  {
    id: 'lp-3',
    name: 'Rocco',
    breed: 'Jack Russell',
    age: '2 años',
    status: 'PERDIDA',
    location: 'Barrio Italia, Providencia',
    comuna: 'Providencia',
    reportedAgo: 'Hace 6 horas',
    description: 'Se soltó de la correa cerca de Av. Italia con Marín. Tiene una mancha café en la oreja izquierda.',
    contactPhone: '+56 9 9104 3388',
    accentBg: '#FFF3E0',
  },
];

export const INITIAL_REVIEWS: CommunityReview[] = [
  {
    id: 'rev-1',
    author: 'Camila Soto',
    walkerName: 'Javiera Morales',
    comuna: 'Providencia',
    rating: 5,
    date: '18 Jun 2026',
    comment: 'Excelente puntualidad. Mandó fotos de Bruno en el parque y pude ver toda la ruta GPS desde el trabajo.',
  },
  {
    id: 'rev-2',
    author: 'Andrés Peña',
    walkerName: 'Sofía Contreras',
    comuna: 'Ñuñoa',
    rating: 5,
    date: '15 Jun 2026',
    comment: 'Muy cariñosa con mi perro senior. Da mucha tranquilidad saber que su cédula y domicilio están verificados.',
  },
  {
    id: 'rev-3',
    author: 'Valentina Cruz',
    walkerName: 'Matías Rojas',
    comuna: 'Providencia',
    rating: 5,
    date: '12 Jun 2026',
    comment: 'Respeta el cupo máximo de perros por paseo y siempre entrega reporte al finalizar.',
  },
];

export const INITIAL_USER: UserSession = {
  name: 'Camila Soto',
  email: 'camila@correo.cl',
  role: 'Dueña de mascota',
  comuna: 'Providencia',
  memberSince: 'marzo de 2023',
  verifiedIdentity: true,
  verifiedAddress: true,
  verifiedPhone: true,
};

export const INITIAL_PETS: PetProfile[] = [
  {
    id: 'pet-1',
    name: 'Bruno',
    breed: 'Labrador',
    age: '4 años',
    weightKg: 28,
  },
];

export const INITIAL_HISTORY: WalkHistoryItem[] = [
  {
    id: 'wh-1',
    day: '18',
    month: 'JUN',
    walkerName: 'Javiera Morales',
    durationMin: 60,
    comuna: 'Providencia',
    priceClp: 8500,
    status: 'Completado',
  },
  {
    id: 'wh-2',
    day: '12',
    month: 'JUN',
    walkerName: 'Matías Rojas',
    durationMin: 60,
    comuna: 'Providencia',
    priceClp: 7500,
    status: 'Completado',
  },
];

export function formatClp(value: number): string {
  return '$' + value.toLocaleString('es-CL');
}
