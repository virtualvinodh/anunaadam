import React from 'react';
import { Home, HelpCircle, MessageSquare, Heart, Info, FileText, ExternalLink } from 'lucide-react';

interface SidebarLeftProps {
  translations: Record<string, string>;
  language: 'ta' | 'en';
  setLanguage: (lang: 'ta' | 'en') => void;
}

const SidebarLeft: React.FC<SidebarLeftProps> = ({ translations, language, setLanguage }) => {
  const menuItems = [
    { icon: <Home size={18} />, label: translations['Home'] || 'முகப்பு', href: '/' },
    { icon: <HelpCircle size={18} />, label: 'உதவி', href: '/help-ta' },
    { icon: <HelpCircle size={18} />, label: 'Help', href: '/help-en' },
    { icon: <MessageSquare size={18} />, label: translations['Feedback'] || 'கருத்து', href: '/feedback' },
    { icon: <Heart size={18} />, label: 'Donate', href: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=6XUMYC94KPXUW' },
    { icon: <Info size={18} />, label: 'பற்றி | About', href: '/about' },
    { icon: <FileText size={18} />, label: 'Transcription', href: '/transcription' },
  ];

  const otherTools = [
    { label: translations['Aksharamukha'] || 'அக்ஷரமுகம்', href: 'http://www.virtualvinodh.com/aksharamukha' },
    { label: translations['Avalokitam'] || 'அவலோகிதம்', href: 'http://www.avalokitam.com' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-50 p-4 border-r border-gray-200">
      <nav className="space-y-1">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="flex items-center space-x-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-200 hover:text-gray-900 transition-colors"
          >
            <span className="text-gray-500">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-8">
        <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {translations['Other Tools'] || 'மற்ற கருவிகள்'}
        </h3>
        <div className="mt-2 space-y-1">
          {otherTools.map((tool, index) => (
            <a
              key={index}
              href={tool.href}
              className="flex items-center space-x-3 px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-200 hover:text-gray-900 transition-colors"
            >
              <ExternalLink size={14} className="text-gray-400" />
              <span>{tool.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 border-t border-gray-200 pt-6">
        <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          {translations['Language'] || 'மொழி'}
        </h3>
        <div className="flex px-3 space-x-2">
          <button
            onClick={() => setLanguage('ta')}
            className={`px-3 py-1 text-sm rounded-md transition-all ${
              language === 'ta'
                ? 'bg-brand-secondary text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
            }`}
          >
            Tamil
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 text-sm rounded-md transition-all ${
              language === 'en'
                ? 'bg-brand-secondary text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
            }`}
          >
            English
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SidebarLeft;
