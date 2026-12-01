export type UserRole = 'admin' | 'coach' | 'parent' | 'player';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  playerId?: string;   // si es padre, el id del hijo; si es jugador, el suyo
  childrenIds?: string[]; // padres: ids de hijos
}

export interface Player {
  id: string;
  name: string;
  photoURL?: string;
  birthDate: string;
  position: string;
  parentContacts: ParentContact[];
  medicalInfo: MedicalInfo;
  teamId: string;
  createdAt: string;
}

export interface ParentContact {
  name: string;
  phone: string;
  email: string;
  relation: string;
}

export interface MedicalInfo {
  allergies: string[];
  conditions: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface PaymentRecord {
  id: string;
  playerId: string;
  type: 'monthly' | 'uniform' | 'tournament';
  amount: number;
  paidAt?: string;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
  note?: string;
}

export interface Event {
  id: string;
  title: string;
  type: 'training' | 'match';
  start: string;
  end: string;
  location: string;
  locationUrl?: string;
  teamId: string;
  description?: string;
}

export interface Rsvp {
  eventId: string;
  playerId: string;
  status: 'yes' | 'no' | 'maybe';
  updatedAt: string;
}

export interface AttendanceRecord {
  eventId: string;
  playerId: string;
  onTime: boolean;
  notedAt: string;
}

export interface PlayerStats {
  playerId: string;
  seasonId: string;
  goals: number;
  assists: number;
  minutesPlayed: number;
  cleanSheets: number; // para porteros
}

export interface SkillScores {
  technique: number;
  speed: number;
  passing: number;
  shooting: number;
  teamwork: number;
}

export interface PlayerSkills {
  playerId: string;
  updatedAt: string;
  scores: SkillScores;
}

export interface Award {
  id: string;
  playerId: string;
  type: 'player_of_match' | 'teammate_of_week' | 'top_scorer' | 'other';
  title: string;
  eventId?: string;
  awardedAt: string;
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  authorId: string;
  teamId: string;
  createdAt: string;
  pinned?: boolean;
}

export interface CarPoolOffer {
  id: string;
  eventId: string;
  driverId: string;
  driverName: string;
  phone?: string;
  seats: number;
  origin: string;
  notes?: string;
  passengerIds: string[];
}

export interface GalleryItem {
  id: string;
  teamId: string;
  url: string;
  type: 'image' | 'video';
  caption?: string;
  uploadedBy: string;
  createdAt: string;
  eventId?: string;
}

export interface Team {
  id: string;
  name: string;
  category: string;
  season: string;
}
