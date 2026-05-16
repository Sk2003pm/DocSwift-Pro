import { useState } from 'react';
import { Play } from 'lucide-react';

export default function InputForm({ onSubmit, isProcessing }) {
  const [document, setDocument] = useState('');
  const [focus, setFocus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!document.trim() || !focus.trim()) return;
    onSubmit(document, focus);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-400 mb-1">
          Source Document
        </label>
        <textarea
          value={document}
          onChange={(e) => setDocument(e.target.value)}
          placeholder="Paste your long document, report, or text here..."
          className="w-full h-40 bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
          disabled={isProcessing}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-400 mb-1">
          Extraction Focus
        </label>
        <input
          type="text"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
          placeholder="e.g., Extract risks and their severity scores"
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          disabled={isProcessing}
        />
      </div>
      <button
        type="submit"
        disabled={isProcessing || !document.trim() || !focus.trim()}
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
      >
        {isProcessing ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            Processing...
          </span>
        ) : (
          <>
            <Play className="w-4 h-4" />
            Start Extraction
          </>
        )}
      </button>
    </form>
  );
}