import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import Home from '@/pages/Home';
import Search from '@/pages/Search';
import AnimeDetail from '@/pages/AnimeDetail';
import Watch from '@/pages/Watch';
import Watchlist from '@/pages/Watchlist';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/anime/:id" element={<AnimeDetail />} />
            <Route path="/watch/:id" element={<Watch />} />
            <Route path="/watchlist" element={<Watchlist />} />
          </Routes>
        </main>
        <Toaster position="bottom-right" />
        
        <footer className="border-t py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 font-bold text-xl">
              <div className="bg-primary p-1 rounded-lg">
                <Monitor className="text-primary-foreground h-4 w-4" />
              </div>
              ANIVUE
            </div>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              The ultimate destination for anime discovery. Built with React 19 and Jikan API.
            </p>
            <div className="text-xs text-muted-foreground pt-8">
              © {new Date().getFullYear()} AniVue. Not affiliated with MyAnimeList.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// Helper component for footer logo
import { Monitor } from 'lucide-react';

export default App;