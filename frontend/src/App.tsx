import React, { useState, useEffect, useMemo } from 'react';
import {
  transcribeText,
  RULES,
  WordTranscription
} from 'anunaadam-tamil-to-ipa';
import {
  Settings,
  History,
  Type,
  Info,
  Keyboard as KeyboardIcon,
  Sun,
  Moon,
  Copy,
  Share2,
  Image as ImageIcon,
  Download,
  Trash2,
  Columns,
  Upload
} from 'lucide-react';
import { toPng } from 'html-to-image';
import axios from 'axios';

// Components
import { TranscriptionDisplay } from './components/TranscriptionDisplay';
import { SettingsPanel } from './components/SettingsPanel';
import { IPAChart } from './components/IPAChart';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { HistoryPanel } from './components/HistoryPanel';
import { ExampleLibrary } from './components/ExampleLibrary';

export default function App() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'narrow' | 'broad' | 'both'>('narrow');
  const [outputType, setOutputType] = useState<'ipa' | 'tamil-ipa-ruby' | 'ipa-tamil-ruby'>('ipa');
  const [targetScript, setTargetScript] = useState('IPA');
  const [fontSize, setFontSize] = useState(20);
  const [fontFamily, setFontFamily] = useState('DejaVu Sans');
  const [darkMode, setDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [enabledRules, setEnabledRules] = useState<string[]>(Object.keys(RULES));
  const [history, setHistory] = useState<{id: string, text: string, date: number}[]>([]);

  // Initialize
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) document.documentElement.classList.add('dark');

    const savedHistory = localStorage.getItem('transcriptionHistory');
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    // Permalink check
    const hash = window.location.hash;
    if (hash) {
      try {
        const decoded = decodeURIComponent(hash.substring(1));
        const params = new URLSearchParams(decoded);
        const text = params.get('t');
        if (text) setInput(text);
      } catch (e) {
        console.error('Failed to decode permalink', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const [aksharaResult, setAksharaResult] = useState<string>('');

  useEffect(() => {
    if (targetScript !== 'IPA' && input.trim()) {
      const fetchAkshara = async () => {
        try {
          const response = await axios.post('https://aksharamukha-api.appspot.com/api/convert', {
            text: input,
            source: 'Tamil',
            target: targetScript,
            nativize: true
          });
          setAksharaResult(response.data);
        } catch (e) {
          console.error('Aksharamukha error', e);
          setAksharaResult('Error converting script');
        }
      };
      fetchAkshara();
    }
  }, [input, targetScript]);

  const transcription = useMemo(() => {
    if (!input.trim()) return [];
    if (targetScript !== 'IPA') return [];
    return transcribeText(input, { enabledRules });
  }, [input, enabledRules, targetScript]);

  const handleCopy = () => {
    const textToCopy = transcription.map(line => line.map(w => mode === 'broad' ? w.broad.text : w.narrow.text).join(' ')).join('\n');
    navigator.clipboard.writeText(textToCopy);
    alert('Copied to clipboard!');
  };

  const handleShare = () => {
    const params = new URLSearchParams();
    params.set('t', input);
    window.location.hash = encodeURIComponent(params.toString());
    navigator.clipboard.writeText(window.location.href);
    alert('Permalink copied to clipboard!');
  };

  const handleExportImage = () => {
    const node = document.getElementById('transcription-output');
    if (node) {
      toPng(node, { backgroundColor: darkMode ? '#0f172a' : '#f8fafc' })
        .then((dataUrl) => {
          const link = document.createElement('a');
          link.download = 'anunaadam-transcription.png';
          link.href = dataUrl;
          link.click();
        })
        .catch((err) => {
          console.error('Failed to export image', err);
        });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setInput(text);
      };
      reader.readAsText(file);
    }
  };

  const handleBulkDownload = () => {
    const textToDownload = transcription.map(line => line.map(w => mode === 'broad' ? w.broad.text : w.narrow.text).join(' ')).join('\n');
    const blob = new Blob([textToDownload], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'transcription.txt';
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  const addToHistory = () => {
    if (!input.trim()) return;
    const newItem = { id: Date.now().toString(), text: input.substring(0, 100), date: Date.now() };
    const newHistory = [newItem, ...history.filter(h => h.text !== newItem.text)].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('transcriptionHistory', JSON.stringify(newHistory));
  };

  return (
    <div className="min-h-screen transition-colors duration-200">
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <img src="/images/400p.png" alt="Anunaadam" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">Anunaadam</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tamil Transcription Tool</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
             <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
               {darkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <button onClick={() => setShowSettings(!showSettings)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
               <Settings size={20} />
             </button>
             <button onClick={() => setShowHistory(!showHistory)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
               <History size={20} />
             </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onBlur={addToHistory}
                placeholder="Enter Tamil text here..."
                className="w-full h-64 p-4 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 focus:ring-2 focus:ring-primary-500 outline-none resize-none transition-all shadow-sm"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button onClick={() => setShowKeyboard(!showKeyboard)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300">
                  <KeyboardIcon size={18} />
                </button>
              </div>
            </div>

            <ExampleLibrary onSelect={setInput} />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
               <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 cursor-pointer hover:text-primary-600 transition-colors w-fit">
                  <Upload size={14} />
                  <span>Bulk Process (.txt)</span>
                  <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
               </label>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setMode('narrow')}
                  className={`px-3 py-1 text-sm rounded-md transition-all ${mode === 'narrow' ? 'bg-white dark:bg-slate-700 shadow-sm' : ''}`}
                >Narrow</button>
                <button
                  onClick={() => setMode('broad')}
                  className={`px-3 py-1 text-sm rounded-md transition-all ${mode === 'broad' ? 'bg-white dark:bg-slate-700 shadow-sm' : ''}`}
                >Broad</button>
                <button
                  onClick={() => setMode('both')}
                  className={`px-3 py-1 text-sm rounded-md transition-all ${mode === 'both' ? 'bg-white dark:bg-slate-700 shadow-sm' : ''}`}
                >Both</button>
              </div>

              <div className="flex gap-1">
                <button onClick={handleCopy} title="Copy" className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Copy size={18} />
                </button>
                <button onClick={handleShare} title="Share Link" className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Share2 size={18} />
                </button>
                <button onClick={handleExportImage} title="Export as Image" className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <ImageIcon size={18} />
                </button>
                <button onClick={handleBulkDownload} title="Download as TXT" className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Download size={18} />
                </button>
                <button onClick={() => setShowChart(!showChart)} title="IPA Chart" className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Info size={18} />
                </button>
              </div>
            </div>

            <div
              id="transcription-output"
              className="w-full min-h-[16rem] p-6 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50 ipa-text overflow-auto shadow-inner"
              style={{ fontSize: `${fontSize}px`, fontFamily: fontFamily }}
            >
              {transcription.length === 0 ? (
                <p className="text-slate-400 italic">Transcription will appear here...</p>
              ) : (
                <TranscriptionDisplay
                    transcription={transcription}
                    mode={mode}
                    outputType={outputType}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Overlays */}
      {showSettings && <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        fontSize={fontSize} setFontSize={setFontSize}
        fontFamily={fontFamily} setFontFamily={setFontFamily}
        enabledRules={enabledRules} setEnabledRules={setEnabledRules}
        outputType={outputType} setOutputType={setOutputType}
        targetScript={targetScript} setTargetScript={setTargetScript}
      />}

      {showChart && <IPAChart isOpen={showChart} onClose={() => setShowChart(false)} />}

      {showKeyboard && <VirtualKeyboard onInput={(char) => setInput(prev => prev + char)} onClose={() => setShowKeyboard(false)} />}

      {showHistory && <HistoryPanel
        history={history}
        onSelect={(text) => { setInput(text); setShowHistory(false); }}
        onClear={() => { setHistory([]); localStorage.removeItem('transcriptionHistory'); }}
        onClose={() => setShowHistory(false)}
      />}
    </div>
  );
}
