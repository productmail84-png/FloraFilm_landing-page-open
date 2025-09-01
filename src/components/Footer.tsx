import React from 'react';

interface FooterProps {
  isDarkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode }) => {
  return (
    <footer className="mt-24 py-12 px-4">
      {/* Decorative Line */}
      <div className={`max-w-4xl mx-auto mb-8 h-px transition-colors duration-700 ${
        isDarkMode ? 'bg-gradient-to-r from-transparent via-amber-400/40 to-transparent' : 'bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent'
      }`}></div>

      {/* Ornamental Elements */}
      <div className="text-center mb-6">
        <div className={`inline-flex items-center space-x-4 transition-colors duration-700 ${
          isDarkMode ? 'text-amber-400/60' : 'text-cyan-500/60'
        }`}>
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="opacity-70">
            <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6"/>
            <circle cx="15" cy="15" r="5" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8"/>
            <circle cx="15" cy="15" r="2" fill="currentColor" opacity="0.9"/>
          </svg>
          
          <div className={`text-3xl font-bold transition-colors duration-700 ${
            isDarkMode ? 'text-amber-300' : 'text-cyan-600'
          }`} style={{ fontFamily: 'serif' }}>
            ✻
          </div>
          
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="opacity-70">
            <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6"/>
            <circle cx="15" cy="15" r="5" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8"/>
            <circle cx="15" cy="15" r="2" fill="currentColor" opacity="0.9"/>
          </svg>
        </div>
      </div>

      {/* Copyright Text */}
      <div className="text-center">
        <p className={`text-lg font-light tracking-wide transition-colors duration-700 ${
          isDarkMode ? 'text-rose-300/80' : 'text-slate-600'
        }`} style={{ fontFamily: 'serif' }}>
          © 2025 FloraFilm. Все права защищены.
        </p>
        
        {/* Subtitle */}
        <p className={`mt-2 text-sm transition-colors duration-700 ${
          isDarkMode ? 'text-amber-400/60' : 'text-cyan-500/70'
        }`} style={{ fontFamily: 'serif' }}>
          Искусство кино в каждом кадре
        </p>
      </div>

      {/* Bottom Decorative Element */}
      <div className="flex justify-center mt-8">
        <div className={`w-16 h-px transition-colors duration-700 ${
          isDarkMode ? 'bg-gradient-to-r from-transparent via-amber-400/60 to-transparent' : 'bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent'
        }`}></div>
      </div>
    </footer>
  );
};

export default Footer;