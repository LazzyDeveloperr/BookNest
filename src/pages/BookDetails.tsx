import { Card, CardPadding } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Star, Lock, Share2, MoreHorizontal } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";

export default function BookDetails() {
  const { id } = useParams();
  const { books, updateBook } = useAppContext();
  const book = books.find(b => b.id === id);
  const [activeTab, setActiveTab] = useState('Notes & Quotes');
  
  if (!book) {
    return (
      <div className="pb-12 max-w-5xl flex flex-col items-center justify-center pt-20">
         <h2 className="text-2xl font-serif mb-4">Book not found</h2>
         <Link to="/books"><Button>Back to Library</Button></Link>
      </div>
    );
  }

  const handleMarkAsRead = () => {
    updateBook(book.id, { status: "Read", progress: 100 });
  };
  
  return (
    <div className="pb-12 max-w-5xl">
       <Link to="/books" className="inline-flex items-center gap-2 text-nest-text-light hover:text-nest-text transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
       </Link>

       <Card className="mb-8 border-none shadow-none bg-transparent">
          <div className="flex flex-col md:flex-row gap-8">
             {/* Book Cover */}
             <div className="w-48 sm:w-56 shrink-0 aspect-[2/3] rounded-xl overflow-hidden shadow-md">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
             </div>

             {/* Book Info */}
             <div className="flex-1 flex flex-col">
                <h1 className="text-3xl md:text-4xl font-serif font-medium leading-tight mb-2">{book.title}</h1>
                <p className="text-lg text-nest-text-light mb-4">{book.author}</p>
                
                <div className="flex items-center gap-4 text-sm mb-6">
                   {book.rating && (
                   <div className="flex items-center text-nest-terracotta">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 font-medium text-nest-text">{book.rating}</span>
                   </div>
                   )}
                   <div className="flex gap-2">
                       {book.tags?.map(t => (
                           <span key={t} className="px-2 py-0.5 bg-nest-surface rounded-full text-xs text-nest-text-light">{t}</span>
                       ))}
                   </div>
                </div>

                <p className="text-sm text-nest-text-light leading-relaxed mb-8 max-w-2xl">
                   Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pt-6 border-t border-nest-surface">
                   <div>
                      <p className="text-xs text-nest-text-light mb-1">Progress</p>
                      <p className="font-serif font-semibold text-lg">{book.progress}%</p>
                      {book.pages && <p className="text-[10px] text-nest-text-light">{Math.round((book.progress/100)*book.pages)} / {book.pages} pages</p>}
                   </div>
                   <div>
                      <p className="text-xs text-nest-text-light mb-1">Status</p>
                      <p className="font-medium text-sm">{book.status}</p>
                   </div>
                </div>

                <div className="flex flex-wrap gap-3 mt-auto">
                   {book.status !== 'Read' && (
                       <>
                           <Button onClick={() => updateBook(book.id, { status: 'Reading' })}>Continue Reading</Button>
                           <Button variant="secondary" onClick={handleMarkAsRead}>Mark as Read</Button>
                       </>
                   )}
                   <div className="ml-auto flex gap-2">
                       <button className="w-10 h-10 rounded-xl border border-nest-surface flex items-center justify-center text-nest-text-light hover:bg-white transition-colors bg-white">
                          <Share2 className="w-4 h-4" />
                       </button>
                   </div>
                </div>
             </div>
          </div>
       </Card>

       {/* Tabs section */}
       <div className="flex border-b border-nest-surface mb-6">
          {['Notes & Quotes', 'Highlights', 'Reviews'].map((tab) => (
             <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-1 mr-6 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab
                    ? 'border-nest-sage text-nest-text'
                    : 'border-transparent text-nest-text-light hover:text-nest-text'
                }`}
             >
                {tab}
             </button>
          ))}
       </div>

       <div className="grid md:grid-cols-2 gap-6">
          {/* Notes Column */}
          <div className="space-y-4">
             <h3 className="text-sm font-semibold text-nest-text-light uppercase tracking-wider mb-2">Notes</h3>
             <Card className="hover:border-nest-sage transition-colors border-nest-surface/60">
                <CardPadding className="p-4 sm:p-5">
                   <p className="text-sm leading-relaxed text-nest-text italic mb-4">
                      "You have within you right now, everything you need to deal with whatever the world can throw at you."
                   </p>
                   <div className="flex items-center justify-between text-xs text-nest-text-light">
                      <span>— Matt Haig</span>
                      <div className="flex items-center gap-3">
                         <Lock className="w-3 h-3" />
                         <span>May 12, 2024</span>
                      </div>
                   </div>
                </CardPadding>
             </Card>
          </div>

          {/* Quotes Column */}
          <div className="space-y-4">
             <h3 className="text-sm font-semibold text-nest-text-light uppercase tracking-wider mb-2 flex justify-between items-center">
                Favorite Quotes
                <Star className="w-3.5 h-3.5 text-nest-terracotta fill-current" />
             </h3>
             <Card className="bg-nest-sand/10 hover:border-nest-sage transition-colors border-nest-surface/60">
                <CardPadding className="p-4 sm:p-5">
                   <p className="text-sm leading-relaxed text-nest-text font-serif italic mb-4 relative z-10">
                      "It's the possibility of having a dream come true that makes life interesting."
                   </p>
                   <div className="flex items-center justify-between text-xs text-nest-text-light relative z-10">
                      <span>— Paulo Coelho</span>
                      <div className="flex items-center gap-3">
                         <Star className="w-3.5 h-3.5 text-nest-terracotta fill-current" />
                         <span>May 11, 2024</span>
                      </div>
                   </div>
                </CardPadding>
             </Card>
          </div>
       </div>
    </div>
  );
}
