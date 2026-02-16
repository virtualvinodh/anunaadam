import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import MainContent from './components/MainContent';
import { fetchTranscription, updateSession } from './api';
import DOMPurify from 'dompurify';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [language, setLanguage] = useState<'ta' | 'en'>('ta');
  const [method, setMethod] = useState(2); // 2: Broad, 1: Narrow
  const [targetScript, setTargetScript] = useState('IPA');
  const [font, setFont] = useState('Dejavu Sans');
  const [fontSize, setFontSize] = useState(20);
  const [outputMode, setOutputMode] = useState(1); // 1: IPA -> Tamil, 2: Tamil -> IPA, etc.

  const handleTranscription = useCallback(async () => {
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }

    try {
      const data = await fetchTranscription({
        text: inputText,
        tooltip: outputMode,
        method: method,
        target: targetScript === 'IPA' ? undefined : targetScript,
      });
      // Sanitize the output from the PHP backend before rendering
      const sanitized = DOMPurify.sanitize(data, {
        ADD_TAGS: ['ruby', 'rt', 'rp'], // Allow ruby tags for transcription
      });
      setOutputText(sanitized);

      // Update session for persistence if needed
      updateSession('text', inputText);
    } catch (error) {
      console.error('Transcription error:', error);
    }
  }, [inputText, method, targetScript, outputMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleTranscription();
    }, 300); // Debounce
    return () => clearTimeout(timer);
  }, [inputText, method, targetScript, outputMode, handleTranscription]);

  useEffect(() => {
    updateSession('lang', language);
  }, [language]);

  const onPrint = () => window.print();
  const onDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([outputText.replace(/<[^>]*>?/gm, '')], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "transcription.txt";
    document.body.appendChild(element);
    element.click();
  };

  const translations: Record<string, string> = language === 'en' ? {
    'Home': 'Home',
    'Feedback': 'Feedback',
    'Other Tools': 'Other Tools',
    'Language': 'Language',
    'Transcription Method': 'Transcription Method',
    'Broad': 'Broad',
    'Narrow': 'Narrow',
    'Other Scripts': 'Other Scripts',
    'IPA Font': 'IPA Font',
    'Font Size': 'Font Size',
    'Text Output': 'Text Output',
    'Save as File': 'Save as File',
    'Print...': 'Print...',
    'TXT File': 'TXT File',
    'IPA → Tamil': 'IPA → Tamil',
    'Tamil → IPA': 'Tamil → IPA',
  } : {};

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 text-gray-900">
      <Header
        title={language === 'ta' ? 'அனுநாதம்' : 'Anunaadam'}
        subtitle={language === 'ta' ? 'தமிழ் ஒலிப்பு எழுத்து மாற்றி' : 'Tamil Transcription Tool'}
        ipaTitle="ənʉnɑːd̪əm"
      />

      <div className="flex flex-1 overflow-hidden">
        <SidebarLeft
          translations={translations}
          language={language}
          setLanguage={setLanguage}
        />

        <MainContent
          inputText={inputText}
          setInputText={setInputText}
          outputText={outputText}
          fontFamily={font}
          fontSize={fontSize}
        />

        <SidebarRight
          translations={translations}
          method={method}
          setMethod={setMethod}
          targetScript={targetScript}
          setTargetScript={setTargetScript}
          font={font}
          setFont={setFont}
          fontSize={fontSize}
          setFontSize={setFontSize}
          outputMode={outputMode}
          setOutputMode={setOutputMode}
          onPrint={onPrint}
          onDownload={onDownload}
        />
      </div>

      <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        <div className="max-w-7xl mx-auto px-4">
          <p className="mb-2">|| எல்லாச் சொல்லும் பொருள் குறித்தனவே | <span>| సిద్ధే శబ్దార్థసంబంధే ||</span></p>
          <p>Copyright © 2014-2026 Vinodh Rajan. Released under GNU AGPL v3 license.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
