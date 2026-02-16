import React from 'react';

interface HeaderProps {
  title: string;
  subtitle: string;
  ipaTitle: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, ipaTitle }) => {
  return (
    <header className="bg-white border-b border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <div className="flex items-center space-x-6 mb-4">
          <img src="/images/400p.png" alt="Anunaadam Logo" className="h-24" />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-brand-primary">
              {title} <span className="text-brand-accent mx-2">|</span> <span className="font-serif italic text-gray-600">{ipaTitle}</span>
            </h1>
            <h2 className="text-xl text-brand-secondary mt-2 font-medium">
              {subtitle}
            </h2>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
