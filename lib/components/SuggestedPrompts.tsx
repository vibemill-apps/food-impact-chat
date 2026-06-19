import { suggestedPrompts } from "../data";

export default function SuggestedPrompts({ onSelect }: { onSelect: (text: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestedPrompts.map((prompt, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(prompt)}
          className="bg-white border border-green-300 text-green-700 text-xs px-3 py-1.5 rounded-full hover:bg-green-100 transition"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
