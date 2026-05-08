import React, { createContext, useContext, useState, useEffect } from 'react';
import { Book, User, ReadingListItem, Activity, Quote } from '../types';
import { 
  books as initialBooks, 
  user as initialUser, 
  readingList as initialReadingList, 
  activity as initialActivity, 
  quotes as initialQuotes 
} from '../data/mock';

interface AppContextType {
  user: User;
  books: Book[];
  readingList: ReadingListItem[];
  activity: Activity[];
  quotes: Quote[];
  
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  moveToLibrary: (item: ReadingListItem) => void;
  updateUser: (updates: Partial<User>) => void;
  toggleQuoteFavorite: (id: string) => void;
  addActivity: (text: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('nest_user');
    return saved ? JSON.parse(saved) : initialUser;
  });

  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('nest_books');
    return saved ? JSON.parse(saved) : initialBooks;
  });

  const [readingList, setReadingList] = useState<ReadingListItem[]>(() => {
    const saved = localStorage.getItem('nest_readingList');
    return saved ? JSON.parse(saved) : initialReadingList;
  });

  const [activity, setActivity] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('nest_activity');
    return saved ? JSON.parse(saved) : initialActivity;
  });

  const [quotes, setQuotes] = useState<Quote[]>(() => {
    const saved = localStorage.getItem('nest_quotes');
    return saved ? JSON.parse(saved) : initialQuotes;
  });

  // Persist State
  useEffect(() => localStorage.setItem('nest_user', JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem('nest_books', JSON.stringify(books)), [books]);
  useEffect(() => localStorage.setItem('nest_readingList', JSON.stringify(readingList)), [readingList]);
  useEffect(() => localStorage.setItem('nest_activity', JSON.stringify(activity)), [activity]);
  useEffect(() => localStorage.setItem('nest_quotes', JSON.stringify(quotes)), [quotes]);

  const addActivity = (text: string) => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      text,
      time: 'Just now',
      icon: 'file'
    };
    setActivity(prev => [newActivity, ...prev].slice(0, 10)); // Keep last 10
  };

  const addBook = (book: Omit<Book, 'id'>) => {
    const newBook = { ...book, id: Date.now().toString() };
    setBooks(prev => [...prev, newBook]);
    addActivity(`You added "${book.title}" to your books`);
  };

  const updateBook = (id: string, updates: Partial<Book>) => {
    setBooks(prev => prev.map(b => {
      if (b.id === id) {
        if (updates.status === 'Read' && b.status !== 'Read') {
          addActivity(`You finished "${b.title}"`);
        }
        return { ...b, ...updates };
      }
      return b;
    }));
  };

  const deleteBook = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  const moveToLibrary = (item: ReadingListItem) => {
    setReadingList(prev => prev.filter(r => r.id !== item.id));
    const coverColors = ['1589829085413-56de8ae18c73', '1543002588-bfa74002ed7e', '1532012197267-da84d127e765'];
    const randomCover = coverColors[Math.floor(Math.random() * coverColors.length)];
    
    addBook({
      title: item.title,
      author: item.author,
      cover: `https://images.unsplash.com/photo-${randomCover}?q=80&w=300&auto=format&fit=crop`,
      status: 'Want to Read',
      progress: 0,
      tags: [item.tag]
    });
  };

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const toggleQuoteFavorite = (id: string) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, isFavorite: !q.isFavorite } : q));
  };

  return (
    <AppContext.Provider value={{
      user, books, readingList, activity, quotes,
      addBook, updateBook, deleteBook, moveToLibrary, updateUser, toggleQuoteFavorite, addActivity
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
