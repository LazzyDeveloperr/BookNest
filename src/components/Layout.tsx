import { BookOpen, Home, Library, List, Settings, Target, FileText, Search, Bell, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Home", icon: Home, href: "/" },
  { label: "My Books", icon: Library, href: "/books" },
  { label: "Reading List", icon: List, href: "/reading-list" },
  { label: "Goals & Stats", icon: Target, href: "/stats" },
  { label: "Notes & Quotes", icon: FileText, href: "/notes" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { user } = useAppContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-nest-bg">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop & Mobile */}
      <aside className={cn(
        "w-64 fixed inset-y-0 left-0 bg-nest-bg border-r border-nest-surface flex flex-col p-6 z-50 transition-transform duration-300 ease-in-out md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between mb-10 pl-2">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-nest-sage" />
            <span className="font-serif text-2xl font-semibold tracking-tight text-nest-text">BookNest</span>
          </div>
          <button 
            className="md:hidden text-nest-text-light hover:text-nest-text p-1"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "bg-nest-surface text-nest-text"
                    : "text-nest-text-light hover:bg-white/50 hover:text-nest-text"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-nest-sage" : "")} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 flex items-center gap-3 pl-2">
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full bg-nest-surface object-cover" />
          <div>
            <p className="text-sm font-medium text-nest-text">{user.fullName}</p>
            <p className="text-xs text-nest-text-light">Book Lover</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 flex flex-col min-h-screen max-w-full overflow-x-hidden">
        {/* Topbar */}
        <header className="h-20 flex items-center justify-between px-4 sm:px-8 z-10 sticky top-0 bg-nest-bg/80 backdrop-blur-md">
          {/* Mobile title or spacer */}
          <div className="md:hidden flex items-center gap-3">
             <button 
                className="text-nest-text p-1 hover:bg-nest-surface rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
             >
                <Menu className="w-6 h-6" />
             </button>
             <div className="flex items-center gap-2">
               <BookOpen className="w-5 h-5 text-nest-sage" />
               <span className="font-serif text-xl font-semibold hidden sm:inline-block">BookNest</span>
             </div>
          </div>
          
          <div className="hidden md:flex flex-1" />

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <div className="relative group hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-nest-text-light" />
              <input
                type="text"
                placeholder="Search books, authors..."
                className="w-48 lg:w-64 pl-9 pr-4 py-2 rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-nest-surface transition-all placeholder:text-nest-text-light"
              />
            </div>
            {/* Mobile search icon only */}
            <button className="w-10 h-10 rounded-full flex sm:hidden items-center justify-center text-nest-text hover:bg-nest-surface transition-colors">
               <Search className="w-5 h-5" />
            </button>

            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-nest-text hover:bg-nest-surface transition-colors relative shrink-0">
               <Bell className="w-5 h-5" />
               <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-nest-terracotta rounded-full border-2 border-white"></span>
            </button>
            <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full md:hidden shrink-0 object-cover" />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 pt-0 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
