import React from 'react';

const EXAMPLES = [
  {
    title: "Thirukkural",
    text: "அகர முதல எழுத்தெல்லாம் ஆதி\nபகவன் முதற்றே உலகு."
  },
  {
      title: "Purananuru",
      text: "யாதும் ஊரே யாவரும் கேளிர்"
  },
  {
    title: "Modern Phrase",
    text: "வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?"
  }
];

interface Props {
  onSelect: (text: string) => void;
}

export const ExampleLibrary: React.FC<Props> = ({ onSelect }) => {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Try an Example</h3>
      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map(ex => (
          <button
            key={ex.title}
            onClick={() => onSelect(ex.text)}
            className="px-3 py-1.5 text-xs font-medium rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary-500 hover:text-primary-600 transition-all shadow-sm"
          >
            {ex.title}
          </button>
        ))}
      </div>
    </div>
  );
};
