import React from 'react';
import { Settings, Type, MoveRight, Download, Printer } from 'lucide-react';

interface SidebarRightProps {
  translations: Record<string, string>;
  method: number;
  setMethod: (method: number) => void;
  targetScript: string;
  setTargetScript: (script: string) => void;
  font: string;
  setFont: (font: string) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  outputMode: number;
  setOutputMode: (mode: number) => void;
  onPrint: () => void;
  onDownload: () => void;
}

const SidebarRight: React.FC<SidebarRightProps> = ({
  translations,
  method,
  setMethod,
  targetScript,
  setTargetScript,
  font,
  setFont,
  fontSize,
  setFontSize,
  outputMode,
  setOutputMode,
  onPrint,
  onDownload,
}) => {
  const scripts = [
    { value: 'IPA', label: translations['IPA'] || 'ஐ.பி.ஏ' },
    { value: 'Telugu', label: translations['Telugu'] || 'தெலுங்கு' },
    { value: 'Kannada', label: translations['Kannada'] || 'கன்னடம்' },
    { value: 'Malayalam', label: translations['Malayalam'] || 'மலையாளம்' },
    { value: 'Devanagari', label: translations['Devanagari (Hindi)'] || 'தேவநாகரி (ஹிந்தி)' },
    { value: 'Gujarati', label: translations['Gujarati'] || 'குஜராத்தி' },
    { value: 'Punjabi', label: translations['Punjabi (Gurmukhi)'] || 'பஞ்சாபி (குர்முகி)' },
    { value: 'Bengali', label: translations['Bengali'] || 'வங்காளம்' },
    { value: 'Urdu', label: translations['Urdu'] || 'உருது' },
    { value: 'Grantha', label: translations['Grantha'] || 'கிரந்தம்' },
    { value: 'TamilGrantha', label: translations['Tamil-Grantha'] || 'தமிழ்-கிரந்தம்' },
  ];

  const fonts = [
    'Andika', 'Arial Unicode MS', 'Charis SIL', 'Dejavu Sans', 'Dejavu Serif',
    'Doulos SIL', 'Gentium Plus', 'Lucida Sans Unicode', 'Tahoma'
  ];

  const outputModes = [
    { value: 1, label: translations['IPA → Tamil'] || 'IPA → தமிழ்' },
    { value: 2, label: translations['Tamil → IPA'] || 'தமிழ் → IPA' },
    { value: 3, label: 'தமிழ் (IPA)' }, // Simplified for ruby display
    { value: 4, label: 'IPA (தமிழ்)' },
  ];

  return (
    <aside className="w-72 flex-shrink-0 bg-white p-4 border-l border-gray-200 overflow-y-auto">
      <div className="space-y-6">
        {/* Transcription Method */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
            <Settings size={16} className="text-brand-secondary" />
            <span>{translations['Transcription Method'] || 'ஒலிபெயர்ப்பு முறை'}</span>
          </label>
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setMethod(2)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                method === 2 ? 'bg-white shadow-sm text-brand-secondary' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {translations['Broad'] || 'பரவலான'}
            </button>
            <button
              onClick={() => setMethod(1)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                method === 1 ? 'bg-white shadow-sm text-brand-secondary' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {translations['Narrow'] || 'குறுகலான'}
            </button>
          </div>
        </div>

        {/* Other Scripts */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
            <MoveRight size={16} className="text-brand-secondary" />
            <span>{translations['Other Scripts'] || 'பிற எழுத்துமுறைகள்'}</span>
          </label>
          <select
            value={targetScript}
            onChange={(e) => setTargetScript(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-brand-secondary focus:border-brand-secondary block p-2.5"
          >
            {scripts.map((script) => (
              <option key={script.value} value={script.value}>
                {script.label}
              </option>
            ))}
          </select>
        </div>

        <hr className="border-gray-100" />

        {/* Font Selection */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
            <Type size={16} className="text-brand-secondary" />
            <span>{translations['IPA Font'] || 'ஐ.பி.ஏ எழுத்துரு'}</span>
          </label>
          <select
            value={font}
            onChange={(e) => setFont(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-brand-secondary focus:border-brand-secondary block p-2.5 mb-4"
          >
            {fonts.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {translations['Font Size'] || 'எழுத்துரு அளவு'} ({fontSize}px)
          </label>
          <input
            type="range"
            min="10"
            max="40"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
          />
        </div>

        <hr className="border-gray-100" />

        {/* Output Mode */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            {translations['Text Output'] || 'உரை வெளியீடு'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {outputModes.map((mode) => (
              <button
                key={mode.value}
                onClick={() => setOutputMode(mode.value)}
                className={`py-2 px-1 text-xs font-medium rounded-md border transition-all ${
                  outputMode === mode.value
                    ? 'bg-brand-secondary text-white border-brand-secondary shadow-md'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Save Options */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {translations['Save as File'] || 'கோப்பாக சேமிக்க'}
          </label>
          <button
            onClick={onPrint}
            className="w-full flex items-center justify-center space-x-2 bg-white text-gray-700 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer size={16} />
            <span className="text-sm font-medium">{translations['Print...'] || 'அச்சிடுக...'}</span>
          </button>
          <button
            onClick={onDownload}
            className="w-full flex items-center justify-center space-x-2 bg-white text-gray-700 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download size={16} />
            <span className="text-sm font-medium">{translations['TXT File'] || 'TXT கோப்பாக'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;
