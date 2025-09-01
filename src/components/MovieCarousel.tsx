import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  year: string;
  genre: string;
  image: string;
}

interface MovieCarouselProps {
  isDarkMode: boolean;
  movies: Movie[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  currentMovie: Movie;
}

const MovieCarousel: React.FC<MovieCarouselProps> = ({ 
  isDarkMode, 
  movies, 
  currentIndex, 
  setCurrentIndex, 
  currentMovie 
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const nextMovie = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  const prevMovie = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  return (
    <div className="max-w-4xl mx-auto mb-16">
      <div className="text-center mb-12">
        <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-colors duration-700 ${
          isDarkMode ? 'text-rose-200' : 'text-slate-700'
        }`} style={{ fontFamily: 'serif' }}>
          Избранные фильмы
        </h2>
        <div className={`w-24 h-1 mx-auto rounded-full transition-colors duration-700 ${
          isDarkMode ? 'bg-amber-400' : 'bg-cyan-500'
        }`}></div>
      </div>

      {/* Carousel Container */}
      <div className="relative flex justify-center items-center">
        {/* Navigation Buttons */}
        <button
          onClick={prevMovie}
          className={`absolute left-4 z-20 p-3 rounded-full transition-all duration-300 hover:scale-110 ${
            isDarkMode 
              ? 'bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 shadow-amber-400/20' 
              : 'bg-cyan-500/20 text-cyan-600 hover:bg-cyan-500/30 shadow-cyan-500/20'
          } backdrop-blur-sm shadow-lg hover:shadow-xl`}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextMovie}
          className={`absolute right-4 z-20 p-3 rounded-full transition-all duration-300 hover:scale-110 ${
            isDarkMode 
              ? 'bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 shadow-amber-400/20' 
              : 'bg-cyan-500/20 text-cyan-600 hover:bg-cyan-500/30 shadow-cyan-500/20'
          } backdrop-blur-sm shadow-lg hover:shadow-xl`}
        >
          <ChevronRight size={24} />
        </button>

        {/* Three Card Carousel */}
        <div className="flex items-center justify-center space-x-8 w-full max-w-6xl mx-auto px-16">
          {[-1, 0, 1].map((offset) => {
            const movieIndex = (currentIndex + offset + movies.length) % movies.length;
            const movie = movies[movieIndex];
            const isCenter = offset === 0;
            
            return (
              <div 
                key={movieIndex}
                className={`relative perspective-1000 cursor-pointer transition-all duration-700 ${
                  isCenter 
                    ? 'w-80 h-96 z-10' 
                    : 'w-64 h-80 z-0 opacity-60 scale-90'
                } ${isFlipped && isCenter ? 'rotate-y-180' : ''}`}
                onClick={() => {
                  if (isCenter) {
                    setIsFlipped(!isFlipped);
                  } else {
                    setCurrentIndex(movieIndex);
                  }
                }}
              >
                {/* Card Front */}
                <div className={`absolute inset-0 w-full h-full preserve-3d transition-all duration-700 ${
                  isFlipped && isCenter ? 'rotate-y-180' : ''
                }`}>
                  <div className={`absolute inset-0 w-full h-full backface-hidden rounded-2xl overflow-hidden transition-all duration-700 ${
                    isDarkMode 
                      ? 'bg-gradient-to-br from-rose-900/30 via-amber-900/20 to-emerald-900/30 shadow-2xl shadow-amber-400/20' 
                      : 'bg-gradient-to-br from-cyan-100/50 via-orange-100/40 to-pink-100/50 shadow-2xl shadow-cyan-500/20'
                  } backdrop-blur-lg border border-white/20 hover:shadow-3xl ${isCenter ? 'hover:scale-105' : 'hover:scale-95'}`}>
                    {/* Holographic Effect */}
                    <div className={`absolute inset-0 opacity-30 transition-opacity duration-700 ${
                      isDarkMode ? 'bg-gradient-to-tr from-amber-400/20 to-rose-400/20' : 'bg-gradient-to-tr from-cyan-300/20 to-orange-300/20'
                    }`}></div>
                    
                    {/* Movie Poster */}
                    <div className="relative z-10 p-6 h-full flex flex-col">
                      <div className="flex-1 bg-gradient-to-b from-slate-800 to-slate-900 rounded-xl overflow-hidden mb-4 shadow-lg">
                        <img 
                          src={movie.image} 
                          alt={movie.title}
                          className="w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      </div>

                      <div className="text-center">
                        <h3 className={`text-xl font-bold mb-2 transition-colors duration-700 ${
                          isDarkMode ? 'text-amber-200' : 'text-slate-800'
                        }`} style={{ fontFamily: 'serif' }}>
                          {movie.title}
                        </h3>
                        <p className={`text-sm transition-colors duration-700 ${
                          isDarkMode ? 'text-rose-300' : 'text-slate-600'
                        }`}>
                          {movie.year} • {movie.genre}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Back - Only for center card */}
                  {isCenter && (
                    <div className={`absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl overflow-hidden transition-all duration-700 ${
                      isDarkMode 
                        ? 'bg-gradient-to-br from-emerald-900/40 via-rose-900/30 to-amber-900/40 shadow-2xl shadow-emerald-400/20' 
                        : 'bg-gradient-to-br from-pink-100/60 via-cyan-100/50 to-orange-100/60 shadow-2xl shadow-pink-500/20'
                    } backdrop-blur-lg border border-white/20`}>
                      <div className="p-8 h-full flex flex-col justify-center items-center text-center">
                        <Play size={48} className={`mb-6 transition-colors duration-700 ${
                          isDarkMode ? 'text-amber-300' : 'text-cyan-600'
                        }`} />
                        <h3 className={`text-2xl font-bold mb-4 transition-colors duration-700 ${
                          isDarkMode ? 'text-amber-200' : 'text-slate-800'
                        }`} style={{ fontFamily: 'serif' }}>
                          Смотреть сейчас
                        </h3>
                        <p className={`text-sm leading-relaxed transition-colors duration-700 ${
                          isDarkMode ? 'text-rose-300' : 'text-slate-600'
                        }`}>
                          Погружайтесь в мир кинематографа с FloraFilm. Каждый кадр — произведение искусства.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Movie Indicators */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-20 flex space-x-3">
          {movies.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? isDarkMode ? 'bg-amber-400 shadow-amber-400/50' : 'bg-cyan-500 shadow-cyan-500/50'
                  : isDarkMode ? 'bg-rose-700/50' : 'bg-slate-400/50'
              } hover:scale-125 shadow-lg`}
            />
          ))}
        </div>
      </div>

      {/* Instruction Text */}
      <div className="text-center mt-24">
        <p className={`text-sm transition-colors duration-700 ${
          isDarkMode ? 'text-rose-300/70' : 'text-slate-500'
        }`} style={{ fontFamily: 'serif' }}>
          Нажмите на центральную карточку, чтобы перевернуть • Нажмите на боковые карточки для навигации
        </p>
      </div>
    </div>
  );
};

export default MovieCarousel;