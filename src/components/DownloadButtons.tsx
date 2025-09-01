import React from 'react';
import { Smartphone, Apple, Download, Play } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  year: string;
  genre: string;
  image: string;
}

interface DownloadButtonsProps {
  isDarkMode: boolean;
  currentMovie: Movie;
}

const DownloadButtons: React.FC<DownloadButtonsProps> = ({ isDarkMode, currentMovie }) => {
  const buttons = [
    { icon: Smartphone, text: 'Установить для Android', accent: 'emerald' },
    { icon: Apple, text: 'Установить для iOS', accent: 'blue' },
    { icon: Download, text: 'Скачать в RuStore', accent: 'purple' },
    { icon: Play, text: 'Смотреть онлайн', accent: 'rose' }
  ];

  return (
    <div className="max-w-4xl mx-auto mt-20">
      <div className="text-center mb-12">
        <h2 className={`text-3xl md:text-4xl font-bold mb-6 transition-colors duration-700 ${
          isDarkMode ? 'text-rose-200' : 'text-slate-700'
        }`} style={{ fontFamily: 'serif' }}>
          Начните просмотр
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {buttons.map((button, index) => {
          const Icon = button.icon;
          const accentColors = {
            emerald: isDarkMode ? 'from-emerald-700 to-emerald-900 border-emerald-500/30 hover:border-emerald-400/50 text-emerald-200 hover:shadow-emerald-400/20' : 'from-emerald-400 to-emerald-600 border-emerald-300/50 hover:border-emerald-400/70 text-white hover:shadow-emerald-500/30',
            blue: isDarkMode ? 'from-blue-700 to-blue-900 border-blue-500/30 hover:border-blue-400/50 text-blue-200 hover:shadow-blue-400/20' : 'from-blue-400 to-blue-600 border-blue-300/50 hover:border-blue-400/70 text-white hover:shadow-blue-500/30',
            purple: isDarkMode ? 'from-purple-700 to-purple-900 border-purple-500/30 hover:border-purple-400/50 text-purple-200 hover:shadow-purple-400/20' : 'from-purple-400 to-purple-600 border-purple-300/50 hover:border-purple-400/70 text-white hover:shadow-purple-500/30',
            rose: isDarkMode ? 'from-rose-700 to-rose-900 border-rose-500/30 hover:border-rose-400/50 text-rose-200 hover:shadow-rose-400/20' : 'from-rose-400 to-rose-600 border-rose-300/50 hover:border-rose-400/70 text-white hover:shadow-rose-500/30'
          };

          return (
            <button
              key={index}
              className={`group relative p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${
                isDarkMode 
                  ? 'bg-slate-800/40 border border-white/10 hover:bg-slate-800/60' 
                  : 'bg-white/60 border border-white/40 hover:bg-white/80'
              } backdrop-blur-lg shadow-xl hover:shadow-2xl`}
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              {/* Vintage Frame Effect */}
              <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                isDarkMode ? 'bg-gradient-to-br from-amber-400/5 to-rose-400/5' : 'bg-gradient-to-br from-cyan-300/10 to-orange-300/10'
              } group-hover:opacity-100 opacity-50`}></div>

              {/* Corner Decorations */}
              <div className={`absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 transition-colors duration-700 ${
                isDarkMode ? 'border-amber-400/50' : 'border-cyan-500/50'
              }`}></div>
              <div className={`absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 transition-colors duration-700 ${
                isDarkMode ? 'border-amber-400/50' : 'border-cyan-500/50'
              }`}></div>
              <div className={`absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 transition-colors duration-700 ${
                isDarkMode ? 'border-amber-400/50' : 'border-cyan-500/50'
              }`}></div>
              <div className={`absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 transition-colors duration-700 ${
                isDarkMode ? 'border-amber-400/50' : 'border-cyan-500/50'
              }`}></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className={`mb-4 p-4 rounded-full transition-all duration-500 bg-gradient-to-br ${accentColors[button.accent as keyof typeof accentColors]} border-2 group-hover:scale-110 shadow-lg group-hover:shadow-xl`}>
                  <Icon size={24} />
                </div>
                <h3 className={`font-semibold text-lg mb-2 transition-colors duration-700 ${
                  isDarkMode ? 'text-rose-200' : 'text-slate-800'
                }`} style={{ fontFamily: 'serif' }}>
                  {button.text}
                </h3>
                <div className={`w-full h-px transition-colors duration-700 ${
                  isDarkMode ? 'bg-gradient-to-r from-transparent via-amber-400/30 to-transparent' : 'bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent'
                }`}></div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Current Movie Info */}
      <div className="text-center mt-12">
        <div className={`inline-block px-8 py-4 rounded-full transition-all duration-700 ${
          isDarkMode 
            ? 'bg-slate-800/40 border border-amber-400/30 text-amber-200' 
            : 'bg-white/60 border border-cyan-300/50 text-slate-700'
        } backdrop-blur-lg shadow-lg`}>
          <span className="font-medium" style={{ fontFamily: 'serif' }}>
            {currentMovie.title} ({currentMovie.year})
          </span>
        </div>
      </div>
    </div>
  );
};

export default DownloadButtons;