
export enum View {
  FEED = 'FEED',
  EXPLORE = 'EXPLORE',
  LEARN = 'LEARN',
  PROFILE = 'PROFILE',
}

export enum Category {
  ANXIETY = 'Anxiety',
  DEPRESSION = 'Depression',
  RELATIONSHIPS = 'Relationships',
  TRAUMA = 'Trauma',
  SELF_ESTEEM = 'Self Esteem',
  WORK_STRESS = 'Work Stress',
  GENERAL = 'General',
}

export interface Comment {
  id: string;
  text: string;
  author: string; // Anonymous ID or Alias
  timestamp: Date;
  isProfessional: boolean;
}

export interface Post {
  id: string;
  category: Category;
  content: string;
  imageUrl?: string; // Added support for post images
  timestamp: Date;
  likes: number;
  comments: Comment[];
  hasProfessionalResponse: boolean;
  professionalResponse?: string; // The AI generated response
  authorAlias?: string;
}

export interface Article {
  id: string;
  title: string;
  category: Category;
  summary: string;
  content: string; // Markdown supported
  imageUrl?: string;
}

export type Role = 'user' | 'expert' | 'guest';

export interface MoodEntry {
  date: string; // ISO date string
  mood: 1 | 2 | 3 | 4 | 5; // 1=Bad, 5=Good
  note?: string;
}

export interface JournalEntry {
  id: string;
  date: Date;
  content: string;
  tags: string[];
}

export interface UserProfile {
  id: string;
  alias: string;
  email?: string;
  role: Role;
  bio?: string;
  theme: 'light' | 'dark';
  interests: Category[];
  isAnonymous: boolean;
  expertInfo?: {
    title: string;
    licenseNumber: string;
    specialties: Category[];
    isVerified: boolean;
  };
  moodHistory: MoodEntry[];
  journalEntries: JournalEntry[];
  savedArticles: string[];
}
