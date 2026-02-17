import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';

const TAMIL_LAYOUT = [
  ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ', 'ஃ'],
  ['க', 'ங', 'ச', 'ஞ', 'ட', 'ண', 'த', 'ந', 'ப', 'ம', 'ய', 'ர'],
  ['ல', 'வ', 'ழ', 'ள', 'ற', 'ன', 'ஜ', 'ஷ', 'ஸ', 'ஹ', '்', 'ா'],
  ['ி', 'ீ', 'ு', 'ூ', 'ெ', 'ே', 'ை', 'ொ', 'ோ', 'ௌ']
];

interface Props {
  onInput: (char: string) => void;
  onClose: () => void;
}

export const VirtualKeyboard: React.FC<Props> = ({ onInput, onClose }) => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-4 lg:p-8 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-2xl">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Tamil Virtual Keyboard</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2">
          {TAMIL_LAYOUT.map((row, i) => (
            <div key={i} className="flex flex-wrap justify-center gap-1">
              {row.map(char => (
                <button
                  key={char}
                  onClick={() => onInput(char)}
                  className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-primary-500 hover:text-primary-600 active:scale-95 transition-all font-medium text-lg shadow-sm"
                >
                  {char}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
