import { Card, CardPadding } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { Filter, SortAsc } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Modal } from "@/components/ui/Modal";

export default function MyBooks() {
  const { books, addBook } = useAppContext();
  const [activeTab, setActiveTab] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', cover: '' });

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title || !newBook.author) return;
    addBook({
      title: newBook.title,
      author: newBook.author,
      cover: newBook.cover || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=300&auto=format&fit=crop',
      status: 'Want to Read',
      progress: 0,
      tags: []
    });
    setNewBook({ title: '', author: '', cover: '' });
    setIsModalOpen(false);
  };
  
  const tabs = [
    { id: 'All', label: 'All', count: books.length },
    { id: 'Reading', label: 'Currently Reading', count: books.filter(b => b.status === 'Reading').length },
    { id: 'Read', label: 'Read', count: books.filter(b => b.status === 'Read').length },
    { id: 'Want to Read', label: 'Want to Read', count: books.filter(b => b.status === 'Want to Read').length },
  ];

  const filteredBooks = books.filter(book => activeTab === 'All' || book.status === activeTab);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-serif font-medium text-nest-text mb-1">My Books</h1>
          <p className="text-nest-text-light">All the books you've read, are reading, or want to read.</p>
        </div>
      </div>

      {/* Tabs & Controls */}
      <div className="flex border-b border-nest-surface">
        <div className="flex space-x-6 flex-1 overflow-x-auto pb-[1px]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-nest-sage text-nest-text'
                  : 'border-transparent text-nest-text-light hover:text-nest-text'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
        
        <div className="hidden sm:flex items-center gap-4 text-sm text-nest-text-light pb-3">
           <button className="flex items-center gap-1.5 hover:text-nest-text transition-colors">
              <Filter className="w-4 h-4" /> Filter
           </button>
           <button className="flex items-center gap-1.5 hover:text-nest-text transition-colors">
              <SortAsc className="w-4 h-4" /> Sort
           </button>
        </div>
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-10">
        {filteredBooks.map((book) => (
          <Link to={`/books/${book.id}`} key={book.id} className="group cursor-pointer flex flex-col h-full">
            <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden shadow-sm mb-3">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            
            <div className="flex flex-col flex-1">
              <h3 className="font-serif font-medium leading-tight mb-1 group-hover:text-nest-sage transition-colors line-clamp-2">{book.title}</h3>
              <p className="text-xs text-nest-text-light mb-3">{book.author}</p>
              
              <div className="mt-auto">
                 <div className="flex justify-between text-[10px] text-nest-text-light mb-1.5">
                    <span>{book.progress}%</span>
                 </div>
                 <div className="w-full h-1.5 bg-nest-surface rounded-full overflow-hidden">
                    <div className="h-full bg-nest-sage rounded-full" style={{ width: `${book.progress}%` }} />
                 </div>
              </div>
            </div>
          </Link>
        ))}
        
        {/* Add New Book Card */}
        <button onClick={() => setIsModalOpen(true)} className="flex flex-col items-center justify-center aspect-[2/3] w-full rounded-lg border-2 border-dashed border-nest-surface hover:border-nest-sage hover:bg-white/50 transition-colors cursor-pointer group">
           <div className="w-10 h-10 rounded-full bg-nest-surface group-hover:bg-nest-sage group-hover:text-white transition-colors flex items-center justify-center text-nest-text-light mb-2">
              <span className="text-xl">+</span>
           </div>
           <p className="text-sm font-medium text-nest-text-light group-hover:text-nest-sage transition-colors">Add New Book</p>
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Book">
        <form onSubmit={handleAddBook} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-nest-text mb-1">Title</label>
            <input 
              type="text" 
              value={newBook.title} 
              onChange={e => setNewBook(p => ({...p, title: e.target.value}))}
              className="w-full px-3 py-2 border border-nest-surface rounded-lg focus:outline-none focus:border-nest-sage bg-white"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-nest-text mb-1">Author</label>
            <input 
              type="text" 
              value={newBook.author} 
              onChange={e => setNewBook(p => ({...p, author: e.target.value}))}
              className="w-full px-3 py-2 border border-nest-surface rounded-lg focus:outline-none focus:border-nest-sage bg-white"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-nest-text mb-1">Cover Image URL (Optional)</label>
            <input 
              type="url" 
              value={newBook.cover} 
              onChange={e => setNewBook(p => ({...p, cover: e.target.value}))}
              className="w-full px-3 py-2 border border-nest-surface rounded-lg focus:outline-none focus:border-nest-sage bg-white"
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <Button type="submit" className="w-full">Add Book</Button>
        </form>
      </Modal>
    </div>
  );
}
