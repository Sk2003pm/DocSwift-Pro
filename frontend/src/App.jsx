import { useState, useRef, useEffect } from 'react';
import InputForm from './components/InputForm';
import LiveAgentTerminal from './components/LiveAgentTerminal';
import SummaryView from './components/SummaryView';
import DataChart from './components/DataChart';
import { Bot, FileText, BarChart3, Database } from 'lucide-react';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState([]);
  const [result, setResult] = useState(null);
  const [llmStream, setLlmStream] = useState('');

  const handleStartExtraction = async (documentText, focusText) => {
    setIsProcessing(true);
    setLogs([]);
    setResult(null);
    setLlmStream('');

    try {
      const response = await fetch('http://localhost:8000/api/extract', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ document: documentText, focus: focusText })
      });

      if (!response.body) throw new Error('No readable stream');

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      let done = false;
      let buffer = '';

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        
        if (value) {
          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split('\n\n');
          buffer = parts.pop() || '';

          for (const part of parts) {
            if (part.startsWith('data: ')) {
              const dataStr = part.replace('data: ', '');
              if (dataStr === '[DONE]') {
                done = true;
                setIsProcessing(false);
                break;
              }

              try {
                const data = JSON.parse(dataStr);
                if (data.type === 'status') {
                  setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), message: data.message }]);
                } else if (data.type === 'token') {
                  setLlmStream(prev => prev + data.content);
                } else if (data.type === 'result') {
                  setResult(data.data);
                  setIsProcessing(false);
                } else if (data.type === 'error') {
                  setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), message: `ERROR: ${data.message}` }]);
                  setIsProcessing(false);
                }
              } catch (err) {
                console.error("Failed to parse SSE data", dataStr, err);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setLogs(prev => [...prev, { time: new Date().toLocaleTimeString(), message: `ERROR: ${error.message}` }]);
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 flex flex-col items-center">
      <header className="w-full max-w-7xl mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
            <Bot className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              DocuSift Pro
            </h1>
            <p className="text-sm text-slate-400">Advanced Document Extraction & Analysis</p>
          </div>
        </div>
      </header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input and Terminal */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-semibold text-slate-100">Document Input</h2>
            </div>
            <InputForm onSubmit={handleStartExtraction} isProcessing={isProcessing} />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col" style={{ minHeight: '300px' }}>
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-semibold text-slate-100">Agent Terminal</h2>
            </div>
            <LiveAgentTerminal logs={logs} llmStream={llmStream} isProcessing={isProcessing} />
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg h-full min-h-[400px]">
             <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-semibold text-slate-100">Extraction Results</h2>
            </div>
            {result ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <SummaryView result={result} />
                <div className="border-t border-slate-800 pt-6 mt-6">
                  <h3 className="text-md font-medium text-slate-300 mb-4">Data Visualization</h3>
                  <DataChart data={result.chartData} />
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                <BarChart3 className="w-16 h-16 opacity-20" />
                <p>Run extraction to view generated summary and charts.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;