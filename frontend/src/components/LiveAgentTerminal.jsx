import { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

export default function LiveAgentTerminal({ logs, llmStream, isProcessing }) {
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs, llmStream]);

  return (
    <div className="flex-1 bg-black rounded-xl p-4 font-mono text-sm overflow-hidden flex flex-col relative border border-slate-800/50 shadow-inner">
      <div className="flex items-center gap-2 text-slate-500 mb-3 border-b border-slate-800 pb-2">
        <Terminal className="w-4 h-4" />
        <span>agent-output.log</span>
      </div>
      
      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto space-y-2 text-emerald-400 scrollbar-thin scrollbar-thumb-slate-700"
      >
        {logs.length === 0 ? (
          <div className="text-slate-600 italic">Waiting for agent to start...</div>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-slate-600 shrink-0">[{log.time}]</span>
              <span className={log.message.startsWith('ERROR') ? 'text-red-400' : 'text-emerald-400'}>
                {log.message}
              </span>
            </div>
          ))
        )}
        
        {llmStream && (
          <div className="mt-4 p-3 bg-slate-900/80 border border-slate-700/50 rounded font-mono text-xs text-blue-300 whitespace-pre-wrap">
            <span className="text-slate-500 mb-1 block">// Active Cognitive Stream</span>
            {llmStream}
          </div>
        )}

        {isProcessing && (
          <div className="flex gap-3 animate-pulse mt-2">
            <span className="text-slate-600 shrink-0">[{new Date().toLocaleTimeString()}]</span>
            <span className="text-emerald-400">_</span>
          </div>
        )}
      </div>
    </div>
  );
}