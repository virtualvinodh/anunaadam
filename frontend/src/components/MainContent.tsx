import React from 'react';

interface MainContentProps {
  inputText: string;
  setInputText: (text: string) => void;
  outputText: string;
  fontFamily: string;
  fontSize: number;
}

const MainContent: React.FC<MainContentProps> = ({
  inputText,
  setInputText,
  outputText,
  fontFamily,
  fontSize,
}) => {
  return (
    <main className="flex-1 flex flex-col p-6 bg-white overflow-hidden">
      <div className="flex-1 flex flex-col space-y-6 max-w-5xl mx-auto w-full">
        {/* Input Section */}
        <div className="flex-1 flex flex-col">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 w-full p-4 text-lg border-2 border-brand-secondary/30 rounded-xl focus:ring-4 focus:ring-brand-secondary/10 focus:border-brand-secondary outline-none transition-all resize-none shadow-sm"
            placeholder="இங்குத் தமிழைத் தட்டச்சு செய்யவும்... (Type Tamil here...)"
          />
        </div>

        {/* Output Section */}
        <div className="flex-1 flex flex-col min-h-[200px]">
          <div
            className="flex-1 w-full p-6 bg-gray-50 border border-gray-200 rounded-xl overflow-y-auto shadow-inner"
            style={{
              fontFamily: fontFamily,
              fontSize: `${fontSize}px`,
              lineHeight: '1.8'
            }}
            dangerouslySetInnerHTML={{ __html: outputText || '<span class="text-gray-400 italic">வெளியீடு இங்குத் தோன்றும்... (Output will appear here...)</span>' }}
          />
        </div>
      </div>
    </main>
  );
};

export default MainContent;
