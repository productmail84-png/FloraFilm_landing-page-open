import React from 'react';

interface HeaderProps {
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode }) => {
  return (
    <header className="text-center py-16 px-4">
      <div className="relative inline-block">
        {/* Decorative Lines */}
        <div className={`absolute -top-4 left-0 right-0 h-px transition-colors duration-700 ${
          isDarkMode ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent' : 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent'
        }`}></div>
        <div className={`absolute -bottom-4 left-0 right-0 h-px transition-colors duration-700 ${
          isDarkMode ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent' : 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent'
        }`}></div>

        {/* Main Logo */}
        <h1 className={`text-6xl md:text-8xl font-bold tracking-wider transition-all duration-700 ${
          isDarkMode 
            ? 'text-amber-300 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]' 
            : 'text-cyan-600 drop-shadow-[0_0_20px_rgba(8,145,178,0.4)]'
        }`} 
        style={{
          fontFamily: 'serif',
          textShadow: isDarkMode 
            ? '0 0 10px rgba(251,191,36,0.8), 0 0 20px rgba(251,191,36,0.6), 0 0 30px rgba(251,191,36,0.4)' 
            : '0 0 10px rgba(8,145,178,0.6), 0 0 20px rgba(8,145,178,0.4), 0 0 30px rgba(8,145,178,0.3)'
        }}>
          FloraFilm
        </h1>

        {/* Subtitle */}
        <p className={`mt-6 text-xl md:text-2xl font-light tracking-wide transition-colors duration-700 ${
          isDarkMode ? 'text-rose-200' : 'text-slate-600'
        }`} style={{ fontFamily: 'serif' }}>
          Кинотеатр в твоём телефоне
        </p>

        {/* Decorative Flourish */}
        <div className={`mt-8 flex justify-center transition-colors duration-700 ${
          isDarkMode ? 'text-amber-400' : 'text-cyan-500'
        }`}>
          <svg width="120" height="20" viewBox="0 0 120 20" fill="none" className="opacity-60">
            <path d="M10 10C20 5 30 15 40 10C50 5 60 15 70 10C80 5 90 15 100 10C105 8 110 12 115 10" 
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
            <circle cx="60" cy="10" r="2" fill="currentColor" opacity="0.8"/>
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Header;