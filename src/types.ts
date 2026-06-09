export interface Doctor {
  id: string;
  name: string;
  nameHi: string;
  title: string;
  titleHi: string;
  education: string[];
  educationHi: string[];
  specialties: string[];
  specialtiesHi: string[];
  experience: string;
  experienceHi: string;
  achievements?: string[];
  achievementsHi?: string[];
  about: string;
  aboutHi: string;
  avatarColor: string; // Tailwinds colors: e.g., 'bg-teal-500'
  schedule: string;
  scheduleHi: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  textHi: string;
  relativeTime: string;
  authorInitial: string;
  badge?: string;
}

export interface Service {
  id: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  iconName: string; // Maps to lucide-react names
  details: string[];
  detailsHi: string[];
}

export interface MediaArticle {
  id: string;
  title: string;
  titleHi: string;
  source: string;
  sourceHi: string;
  date: string;
  summary: string;
  summaryHi: string;
  originalHindiSnippet?: string;
  tags: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  phoneNumber: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  specialty: string;
  notes?: string;
  status: 'confirmed' | 'pending' | 'completed';
  createdAt: string;
}
