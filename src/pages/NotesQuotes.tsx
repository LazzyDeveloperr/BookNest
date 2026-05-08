import { Card, CardPadding } from "@/components/ui/Card";
import { Star, Filter, SortAsc } from "lucide-react";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";

export default function NotesQuotes() {
  const { quotes, toggleQuoteFavorite } = useAppContext();
  const [activeTab, setActiveTab] = useState('All Notes');

  return (
    <div className="space-y-8 pb-12 w-full max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-medium text-nest-text mb-1">Notes & Quotes</h1>
          <p className="text-nest-text-light">Your notes, thoughts, and favorite quotes.</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between border-b gap-y-4 border-nest-surface">
        <div className="flex space-x-6 overflow-x-auto">
          {['All Notes', 'Highlights', 'Quotes'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === tab
                  ? 'border-nest-sage text-nest-text'
                  : 'border-transparent text-nest-text-light hover:text-nest-text'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-4 text-sm text-nest-text-light pb-2 ml-auto">
           <button className="flex items-center gap-1.5 hover:text-nest-text transition-colors">
              <Filter className="w-4 h-4" /> Filter
           </button>
           <button className="flex items-center gap-1.5 hover:text-nest-text transition-colors">
              <SortAsc className="w-4 h-4" /> Sort
           </button>
        </div>
      </div>

      <div className="space-y-4">
        {quotes.map((quote, i) => (
          <Card key={i} className={`hover:border-nest-sage transition-colors border-transparent ${quote.isFavorite ? 'bg-nest-sand/5' : ''}`}>
            <CardPadding className="p-4 sm:p-6">
               <div className="flex items-start justify-between gap-4">
                  <p className="text-[15px] leading-relaxed text-nest-text font-serif italic mb-4 flex-1">
                     "{quote.text}"
                  </p>
                  <button onClick={() => toggleQuoteFavorite(quote.id)} className={`${quote.isFavorite ? 'text-nest-terracotta' : 'text-nest-surface hover:text-nest-terracotta/50'} transition-colors`}>
                     <Star className="w-4 h-4 fill-current" />
                  </button>
               </div>
               <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-nest-text-light gap-2">
                  <div className="flex items-center gap-1">
                     <span>— {quote.author}</span>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:w-1/2">
                     <span className="truncate">From: <span className="font-medium text-nest-text">{quote.book}</span></span>
                     <span className="shrink-0">{quote.date}</span>
                  </div>
               </div>
            </CardPadding>
          </Card>
        ))}
      </div>
    </div>
  );
}
