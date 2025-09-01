import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import Header from './components/Header';
import MovieCarousel from './components/MovieCarousel';
import DownloadButtons from './components/DownloadButtons';
import Footer from './components/Footer';

interface Movie {
  id: number;
  title: string;
  year: string;
  genre: string;
  image: string;
}

const movies: Movie[] = [
  {
    id: 1,
    title: 'Dune: Part Two',
    year: '2024',
    genre: 'Sci-Fi',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'
  },
  {
    id: 2,
    title: 'Oppenheimer',
    year: '2023',
    genre: 'Drama',
    image: 'https://images.pexels.com/photos/7991669/pexels-photo-7991669.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'
  },
  {
    id: 3,
    title: 'The Batman',
    year: '2022',
    genre: 'Action',
    image: 'https://images.pexels.com/photos/7991758/pexels-photo-7991758.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'
  },
  {
    id: 4,
    title: 'Spider-Man',
    year: '2021',
    genre: 'Adventure',
    image: 'https://images.pexels.com/photos/7991864/pexels-photo-7991864.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'
  }
];

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentMovie = movies[currentIndex];

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-red-950 to-emerald-950' 
        : 'bg-gradient-to-br from-cyan-50 via-orange-50 to-pink-50'
    }`}>
      {/* Abstract Digital Texture Overlay */}
      <div className={`fixed inset-0 pointer-events-none transition-opacity duration-700 ${
        isDarkMode ? 'opacity-20' : 'opacity-10'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-200 to-transparent opacity-30 animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-orange-200 rounded-full blur-3xl opacity-20 animate-bounce"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-pink-200 rounded-full blur-2xl opacity-30 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-teal-200 rounded-full blur-3xl opacity-15 animate-bounce" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full transition-all duration-300 hover:scale-110 ${
          isDarkMode 
            ? 'bg-amber-400 text-slate-900 shadow-amber-400/50' 
            : 'bg-slate-700 text-amber-300 shadow-slate-700/50'
        } shadow-lg hover:shadow-xl`}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Grain Effect */}
      <div 
        className={`fixed inset-0 pointer-events-none transition-opacity duration-700 ${
          isDarkMode ? 'opacity-30' : 'opacity-20'
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative z-10">
        <Header isDarkMode={isDarkMode} />
        
        <main className="container mx-auto px-4 py-12">
          <MovieCarousel 
            isDarkMode={isDarkMode} 
            movies={movies}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            currentMovie={currentMovie}
          />
          <DownloadButtons isDarkMode={isDarkMode} currentMovie={currentMovie} />
        </main>

        <Footer isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}

export default App;