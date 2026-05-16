import ReactMarkdown from 'react-markdown';
import { Users, AlertTriangle, BrainCircuit } from 'lucide-react';

export default function SummaryView({ result }) {
  const { summary, confidenceScore, keyEntities, anomalies, thought_process } = result;
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-100">Executive Summary</h3>
        <div className={`px-3 py-1 rounded-full text-sm font-semibold border ${
          confidenceScore > 80 
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
            : confidenceScore > 50 
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
              : 'bg-red-500/10 text-red-400 border-red-500/20'
        }`}>
          Confidence: {confidenceScore}%
        </div>
      </div>
      
      <div className="prose prose-invert prose-slate max-w-none">
        <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800/50">
          <ReactMarkdown>{summary}</ReactMarkdown>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 flex flex-col h-full">
          <h4 className="text-indigo-400 font-semibold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4" /> Key Entities
          </h4>
          {keyEntities && keyEntities.length > 0 ? (
            <ul className="space-y-2 flex-1">
              {keyEntities.map((ent, i) => (
                <li key={i} className="text-sm border-b border-slate-800/50 pb-2 last:border-0 last:pb-0">
                  <strong className="text-slate-200">{ent.name}:</strong> <span className="text-slate-400">{ent.role}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500 italic">No significant entities detected.</p>
          )}
        </div>

        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50 flex flex-col h-full">
          <h4 className="text-rose-400 font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Anomalies & Outliers
          </h4>
          {anomalies && anomalies.length > 0 ? (
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300 flex-1">
              {anomalies.map((anom, i) => (
                <li key={i}>{anom}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500 italic">No significant anomalies detected.</p>
          )}
        </div>
      </div>
      
      <details className="group border border-slate-800/50 rounded-xl bg-slate-950/30 overflow-hidden">
        <summary className="cursor-pointer p-4 font-medium text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-2 select-none outline-none">
          <BrainCircuit className="w-4 h-4" />
          View Agent's Internal Reasoning (Chain of Thought)
        </summary>
        <div className="p-4 pt-0 text-xs text-slate-500 border-t border-slate-800/50 whitespace-pre-wrap font-mono max-h-60 overflow-y-auto">
          {thought_process}
        </div>
      </details>
    </div>
  );
}