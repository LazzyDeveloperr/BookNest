import { Book, User, ReadingListItem, Activity, Quote } from "../types";

export const user: User = {
  name: 'Ava',
  fullName: 'Ava Smith',
  email: 'ava.smith@email.com',
  avatar: 'https://i.pravatar.cc/150?u=ava',
  readingGoal: 50,
};

export const readingProgress = {
  read: 24,
  goal: 35,
  totalGoal: 50,
  streak: 12,
  timeThisWeek: '4h 32m',
};

export const books: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=300&auto=format&fit=crop',
    status: 'Reading',
    progress: 68,
    rating: 4.5,
    pages: 400,
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=300&auto=format&fit=crop',
    status: 'Read',
    progress: 100,
    rating: 5,
    pages: 320,
  },
  {
    id: '3',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=300&auto=format&fit=crop',
    status: 'Read',
    progress: 100,
    rating: 4.8,
    pages: 208,
  },
  {
    id: '4',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=300&auto=format&fit=crop',
    status: 'Read',
    progress: 100,
    rating: 4.7,
    pages: 498,
  },
  {
    id: '5',
    title: 'Deep Work',
    author: 'Cal Newport',
    cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=300&auto=format&fit=crop',
    status: 'Want to Read',
    progress: 0,
    pages: 304,
  },
  {
    id: '6',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=300&auto=format&fit=crop',
    status: 'Want to Read',
    progress: 0,
    pages: 180,
  },
  {
    id: '7',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    cover: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=300&auto=format&fit=crop',
    status: 'Want to Read',
    progress: 0,
    pages: 499,
  },
];

export const readingList: ReadingListItem[] = [
  { id: '101', title: 'The 7 Habits of Highly Effective People', author: 'Stephen R. Covey', tag: 'Self-help', color: 'bg-nest-sand text-nest-text' },
  { id: '102', title: 'Educated', author: 'Tara Westover', tag: 'Memoir', color: 'bg-nest-surface text-nest-text' },
  { id: '103', title: 'Outliers', author: 'Malcolm Gladwell', tag: 'Non-fiction', color: 'bg-nest-surface text-nest-text' },
  { id: '104', title: '1984', author: 'George Orwell', tag: 'Fiction', color: 'bg-nest-surface text-nest-text' },
];

export const activity: Activity[] = [
  { id: '1', text: 'You finished "The Great Gatsby"', time: '2 days ago', icon: 'file' },
  { id: '2', text: 'You added "Deep Work" to Reading List', time: '3 days ago', icon: 'file' },
  { id: '3', text: 'You highlighted a quote in "Sapiens"', time: '5 days ago', icon: 'edit' },
];

export const quotes: Quote[] = [
  { id: 'q1', text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill", book: "The Great Gatsby", date: "May 15, 2024", isFavorite: true },
  { id: 'q2', text: "The mind is everything. What you think you become.", author: "Buddha", book: "Atomic Habits", date: "May 14, 2024", isFavorite: true },
  { id: 'q3', text: "We suffer more often in imagination than in reality.", author: "Seneca", book: "1984", date: "May 10, 2024", isFavorite: false },
];

export const genresData = [
  { name: 'Fiction', value: 45, color: '#A7C4A0' },
  { name: 'Self-help', value: 20, color: '#6CBF6B' },
  { name: 'History', value: 15, color: '#F08A5D' },
  { name: 'Science', value: 10, color: '#EBDCC4' },
  { name: 'Others', value: 10, color: '#EFE6DA' },
];

export const weeklyReadingTime = [
  { name: 'M', time: 1.5 },
  { name: 'T', time: 2.1 },
  { name: 'W', time: 1.8 },
  { name: 'T', time: 3.5 },
  { name: 'F', time: 2.2 },
  { name: 'S', time: 4.0 },
  { name: 'S', time: 5.5 },
];
