import React, { useState } from 'react';
import { WordTranscription, RULES } from 'anunaadam-tamil-to-ipa';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Props {
  transcription: WordTranscription[][];
  mode: 'narrow' | 'broad' | 'both';
  outputType: 'ipa' | 'tamil-ipa-ruby' | 'ipa-tamil-ruby';
}

export const TranscriptionDisplay: React.FC<Props> = ({ transcription, mode, outputType }) => {
  const [selectedWord, setSelectedWord] = useState<WordTranscription | null>(null);

  return (
    <div className="space-y-4">
      {transcription.map((line, i) => (
        <div key={i} className="flex flex-wrap gap-x-2 gap-y-3">
          {line.map((word, j) => (
            <Word
                key={`${i}-${j}`}
                word={word}
                mode={mode}
                outputType={outputType}
                onClick={() => setSelectedWord(word)}
            />
          ))}
        </div>
      ))}

      <AnimatePresence>
        {selectedWord && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400">{selectedWord.original}</h3>
                    <p className="text-sm text-slate-500">{selectedWord.latin}</p>
                  </div>
                  <button onClick={() => setSelectedWord(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">Narrow IPA</p>
                        <p className="text-lg font-medium">{selectedWord.narrow.text}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">Broad IPA</p>
                        <p className="text-lg font-medium">{selectedWord.broad.text}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Applied Rules</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                      {selectedWord.narrow.appliedRules.length === 0 ? (
                        <p className="text-sm text-slate-500 italic">No phonetic transformations applied.</p>
                      ) : (
                        selectedWord.narrow.appliedRules.map((r, idx) => (
                          <div key={idx} className="flex gap-3 p-2 border border-slate-100 dark:border-slate-800 rounded-lg">
                            <span className="text-xs font-mono px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-primary-600 h-fit">
                              {r.ruleId.split('_').pop()}
                            </span>
                            <p className="text-sm leading-tight">{RULES[r.ruleId]?.description || r.ruleId}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface WordProps {
  word: WordTranscription;
  mode: 'narrow' | 'broad' | 'both';
  outputType: 'ipa' | 'tamil-ipa-ruby' | 'ipa-tamil-ruby';
  onClick: () => void;
}

const Word: React.FC<WordProps> = ({ word, mode, outputType, onClick }) => {
  const renderIPAText = (result: any) => {
      return (
          <span>
              {result.segments.map((s: any, i: number) => (
                  <span key={i} className={s.isModified ? 'text-blue-600 dark:text-blue-400 font-bold' : ''}>
                      {s.text}
                  </span>
              ))}
          </span>
      );
  };

  const renderContent = () => {
    if (mode === 'both') {
      return (
        <div className="flex flex-col items-center">
          <span className="text-xs text-slate-400">/{renderIPAText(word.narrow)}/</span>
          <span className="text-sm font-medium">/{renderIPAText(word.broad)}/</span>
        </div>
      );
    }

    const result = mode === 'broad' ? word.broad : word.narrow;

    if (outputType === 'tamil-ipa-ruby') {
      return <ruby className="cursor-pointer">{word.original}<rt>{result.text}</rt></ruby>;
    }
    if (outputType === 'ipa-tamil-ruby') {
      return <ruby className="cursor-pointer">{renderIPAText(result)}<rt>{word.original}</rt></ruby>;
    }

    return <span className="cursor-pointer hover:text-primary-600 transition-colors">/{renderIPAText(result)}/</span>;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="inline-block"
    >
      {renderContent()}
    </motion.div>
  );
};
