
export interface User {
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Flashcard {
  question: string;
  answer: string;
}

export interface CommunityPost {
  id: number;
  author: string;
  avatarUrl: string;
  title: string;
  content: string;
  timestamp: string;
  comments: Comment[];
}

export interface Comment {
  author: string;
  avatarUrl: string;
  content: string;
  timestamp: string;
}

export interface PerformanceData {
  subject: string;
  score: number;
  fullMark: number;
}
