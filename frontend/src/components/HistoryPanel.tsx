import React from 'react';
import { X, Trash2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  history: { id: string, text: string, date: number }[];
  onSelect: (text: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export const HistoryPanel: React.FC<Props> = ({ history, onSelect, onClear, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        className="w-full max-w-md h-full bg-white dark:bg-slate-950 shadow-2xl overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">History</h2>
            <div className="flex gap-2">
                <button onClick={onClear} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full" title="Clear History">
                    <Trash2 size={20} />
                </button>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <X size={24} />
                </button>
            </div>
          </div>

          <div className="space-y-4">
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                <Clock size={48} className="mb-4 opacity-20" />
                <p>No recent transcriptions</p>
              </div>
            ) : (
              history.map(item => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.text)}
                  className="w-full text-left p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-all group"
                >
                  <p className="text-sm font-medium line-clamp-2 mb-1 group-hover:text-primary-600">{item.text}</p>
                  <p className="text-[10px] text-slate-400">{new Date(item.date).toLocaleString()}</p>
                </button>
              ))
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
