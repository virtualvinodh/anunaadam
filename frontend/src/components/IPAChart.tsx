import React from 'react';
import { X, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const IPA_DATA = [
  { category: 'Plosives', items: [
    { ipa: 'p', tamil: 'ப (Initial)', example: 'படம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Voiceless_bilabial_plosive.ogg' },
    { ipa: 'b', tamil: 'ப (Post-nasal)', example: 'அன்பு', audio: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Voiced_bilabial_plosive.ogg' },
    { ipa: 't̪', tamil: 'த (Initial)', example: 'தவம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Voiceless_dental_plosive.ogg' },
    { ipa: 'd̪', tamil: 'த (Post-nasal)', example: 'அந்தம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Voiced_dental_plosive.ogg' },
    { ipa: 'ʈ', tamil: 'ட', example: 'பட்டம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Voiceless_retroflex_plosive.ogg' },
    { ipa: 'ɖ', tamil: 'ட (Post-nasal)', example: 'வண்டி', audio: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Voiced_retroflex_plosive.ogg' },
    { ipa: 'k', tamil: 'க', example: 'பக்கம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Voiceless_velar_plosive.ogg' },
    { ipa: 'g', tamil: 'க (Post-nasal)', example: 'அங்கம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Voiced_velar_plosive.ogg' },
  ]},
  { category: 'Nasals', items: [
    { ipa: 'm', tamil: 'ம', example: 'அம்மா', audio: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Bilabial_nasal.ogg' },
    { ipa: 'n̪', tamil: 'ந', example: 'நன்று', audio: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Dental_nasal.ogg' },
    { ipa: 'n̺', tamil: 'ன', example: 'அன்னம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Alveolar_nasal.ogg' },
    { ipa: 'ɳ', tamil: 'ண', example: 'கண்', audio: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Retroflex_nasal.ogg' },
    { ipa: 'ɲ', tamil: 'ஞ', example: 'ஞாயிறு', audio: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Palatal_nasal.ogg' },
    { ipa: 'ŋ', tamil: 'ங', example: 'அங்ஙனம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Velar_nasal.ogg' },
  ]},
  { category: 'Approximants', items: [
    { ipa: 'ʋ', tamil: 'வ', example: 'வரம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Labiodental_approximant.ogg' },
    { ipa: 'j', tamil: 'ய', example: 'யார்', audio: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Palatal_approximant.ogg' },
    { ipa: 'l', tamil: 'ல', example: 'பலம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Alveolar_lateral_approximant.ogg' },
    { ipa: 'ɭ', tamil: 'ள', example: 'பள்ளம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Retroflex_lateral_approximant.ogg' },
    { ipa: 'ɻ', tamil: 'ழ', example: 'பழம்', audio: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Retroflex_approximant.ogg' },
  ]}
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const IPAChart: React.FC<Props> = ({ onClose }) => {
  const playAudio = (url: string) => {
    const audio = new Audio(url);
    audio.play();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col"
      >
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">IPA Correspondence Chart</h2>
            <p className="text-sm text-slate-500">Tamil graphemes and their phonetic realizations</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {IPA_DATA.map(section => (section && (
              <div key={section.category}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary-600 mb-4">{section.category}</h3>
                <div className="space-y-2">
                  {section.items.map(item => (
                    <div key={item.ipa} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 flex items-center justify-center bg-primary-50 dark:bg-primary-900/30 rounded-lg text-primary-700 dark:text-primary-300 font-bold text-lg">
                          {item.ipa}
                        </div>
                        <div>
                          <p className="text-sm font-bold">{item.tamil}</p>
                          <p className="text-xs text-slate-500 italic">{item.example}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => playAudio(item.audio)}
                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-full transition-all"
                      >
                        <Play size={16} fill="currentColor" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
