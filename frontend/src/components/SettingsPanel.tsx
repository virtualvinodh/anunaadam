import React from 'react';
import { RULES } from 'anunaadam-tamil-to-ipa';
import { X, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  fontSize: number;
  setFontSize: (s: number) => void;
  fontFamily: string;
  setFontFamily: (f: string) => void;
  enabledRules: string[];
  setEnabledRules: (r: string[]) => void;
  outputType: 'ipa' | 'tamil-ipa-ruby' | 'ipa-tamil-ruby';
  setOutputType: (o: 'ipa' | 'tamil-ipa-ruby' | 'ipa-tamil-ruby') => void;
  targetScript: string;
  setTargetScript: (s: string) => void;
}

const SCRIPTS = [
    'IPA', 'Telugu', 'Kannada', 'Malayalam', 'Devanagari', 'Gujarati', 'Punjabi', 'Bengali', 'Urdu', 'Grantha'
];

export const SettingsPanel: React.FC<Props> = ({
  onClose, fontSize, setFontSize, fontFamily, setFontFamily, enabledRules, setEnabledRules, outputType, setOutputType,
  targetScript, setTargetScript
}) => {
  const toggleRule = (id: string) => {
    if (enabledRules.includes(id)) {
      setEnabledRules(enabledRules.filter(r => r !== id));
    } else {
      setEnabledRules([...enabledRules, id]);
    }
  };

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
            <h2 className="text-2xl font-bold">Settings</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
              <X size={24} />
            </button>
          </div>

          <section className="mb-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Appearance</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Font Size: {fontSize}px</label>
                <input
                  type="range" min="12" max="48" value={fontSize}
                  onChange={(e) => setFontSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Font Family</label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-800 dark:bg-slate-900"
                >
                  <option>Andika</option>
                  <option>Arial Unicode MS</option>
                  <option>Charis SIL</option>
                  <option>DejaVu Sans</option>
                  <option>Gentium Plus</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Target Script</label>
                <select
                  value={targetScript}
                  onChange={(e) => setTargetScript(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-800 dark:bg-slate-900 mb-4"
                >
                  {SCRIPTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>

                <label className="block text-sm font-medium mb-2">Output Format (IPA only)</label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: 'ipa', label: 'IPA only' },
                    { id: 'tamil-ipa-ruby', label: 'Tamil with IPA Ruby' },
                    { id: 'ipa-tamil-ruby', label: 'IPA with Tamil Ruby' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setOutputType(opt.id as any)}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${outputType === opt.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-800'}`}
                    >
                      <span className="text-sm font-medium">{opt.label}</span>
                      {outputType === opt.id && <Check size={16} className="text-primary-600" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Phonetic Rules</h3>
              <button
                onClick={() => setEnabledRules(enabledRules.length === Object.keys(RULES).length ? [] : Object.keys(RULES))}
                className="text-xs text-primary-600 font-medium"
              >
                {enabledRules.length === Object.keys(RULES).length ? 'Disable All' : 'Enable All'}
              </button>
            </div>
            <div className="space-y-1">
              {Object.values(RULES).map(rule => (
                <label key={rule.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer group">
                  <div className="relative flex items-center h-5">
                    <input
                      type="checkbox"
                      checked={enabledRules.includes(rule.id)}
                      onChange={() => toggleRule(rule.id)}
                      className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                    />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary-600">{rule.id.split('_').join(' ')}</p>
                    <p className="text-xs text-slate-500">{rule.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
