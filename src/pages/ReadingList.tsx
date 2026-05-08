import { Card, CardPadding } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Filter, SortAsc, Search } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function ReadingList() {
  const { readingList, moveToLibrary } = useAppContext();

  return (
    <div className="space-y-8 pb-12 w-full max-w-4xl mx-auto lg:mx-0">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-medium text-nest-text mb-1">Reading List</h1>
          <p className="text-nest-text-light">Books you plan to read.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-nest-text-light" />
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-nest-surface text-sm focus:outline-none focus:ring-2 focus:ring-nest-sage transition-all placeholder:text-nest-text-light"
            />
          </div>
          <button className="hidden sm:flex items-center gap-1.5 text-sm text-nest-text-light hover:text-nest-text transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="hidden sm:flex items-center gap-1.5 text-sm text-nest-text-light hover:text-nest-text transition-colors">
            <SortAsc className="w-4 h-4" /> Sort
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {readingList.map((book) => (
          <Card key={book.id} className="transition-all hover:border-nest-sage border border-transparent border-b-nest-surface sm:border-transparent">
            <CardPadding className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Cover placeholder */}
              <div className="w-12 h-16 bg-nest-surface rounded flex-shrink-0 flex items-center justify-center text-nest-text-light font-serif text-xs px-1 text-center leading-tight shadow-sm overflow-hidden border border-black/5">
                 <img src={`https://images.unsplash.com/photo-${book.id === '101' ? '1544947950-fa07a98d237f' : book.id === '102' ? '1589829085413-56de8ae18c73' : book.id === '103' ? '1543002588-bfa74002ed7e' : '1532012197267-da84d127e765'}?q=80&w=100&auto=format&fit=crop`} alt="" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-serif font-medium text-lg leading-tight mb-0.5 truncate">{book.title}</h3>
                <p className="text-sm text-nest-text-light mb-2 truncate">{book.author}</p>
                <Tag className={book.color}>{book.tag}</Tag>
              </div>

              <div className="flex-shrink-0 mt-4 sm:mt-0">
                <Button onClick={() => moveToLibrary(book)} variant="secondary" className="w-full sm:w-auto text-xs py-1.5 h-auto rounded-lg">Add to Library</Button>
              </div>
            </CardPadding>
          </Card>
        ))}
      </div>
    </div>
  );
}
