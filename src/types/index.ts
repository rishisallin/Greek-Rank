export interface Chapter {
  id: string;
  name: string;
  council: Council;
  school: string;
  founded: string;
  chapterSize: number;
  pcSize: number;
  alumniNetworkSize: number;
  philanthropy: string;
  philanthropyEarnings: number;
  history: string;
  instagram?: string;
  twitter?: string;
  website?: string;
  rank: number;
  rankChange: number; // positive for up, negative for down
  functionsLastWeek: number;
  dayFunctions: number;
  nightFunctions: number;
}

export type Council = 
  | 'Panhellenic' 
  | 'IFC' 
  | 'Multicultural' 
  | 'NPHC'
  | 'Professional';

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'chapter' | 'philanthropy' | 'event' | 'announcement';
  imageUrl?: string;
  relatedChapters?: string[];
  trending?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  memberOf?: string; // Chapter ID
  eventsAttended: EventAttendance[];
  votedThisWeek: boolean;
}

export interface EventAttendance {
  eventName: string;
  chapterId: string;
  date: string;
  funRating?: number; // 1-5
}

export interface RankingData {
  council: Council;
  rankings: ChapterRanking[];
}

export interface ChapterRanking {
  chapterId: string;
  rank: number;
  previousRank: number;
  score: number;
  metrics: {
    functionsLastWeek: number;
    dayFunctions: number;
    nightFunctions: number;
    philanthropy: number;
    chapterSize: number;
    pcSize: number;
  };
}

