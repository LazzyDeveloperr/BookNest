export type BookStatus = 'Reading' | 'Read' | 'Want to Read';

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  status: BookStatus;
  progress: number; // 0-100
  rating?: number;
  tags?: string[];
  pages?: number;
}

export interface ReadingListItem {
  id: string;
  title: string;
  author: string;
  tag: string;
  color: string;
}

export interface Activity {
  id: string;
  text: string;
  time: string;
  icon: string;
}

export interface User {
  name: string;
  fullName: string;
  email: string;
  avatar: string;
  readingGoal: number;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  book: string;
  date: string;
  isFavorite: boolean;
}
