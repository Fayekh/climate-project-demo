import { useState } from "react";
import { Code2, Cpu, Zap, Flame, CheckCircle, Play, FileCode2, Sparkles, RotateCcw } from "lucide-react";

const BAD_CODE = `function findMatches(data, targets) {
  // Nested loop causes massive CPU strain
  return targets.filter(t => data.includes(t));
}`;

const GOOD_CODE = `function findMatches(data, targets) {
  // Hash map eliminates CPU redundancy
  const dataSet = new Set(data);
  return targets.filter(t => dataSet.has(t));
}`;

export default function CodeProfiler() {
  const [code, setCode] = useState(BAD_CODE);
  const [isProfiling, setIsProfiling] = useState(false);
  const [results, setResults] = useState<{ status: 'bad' | 'good' | 'avg', cpu: number, energy: number, co2: number, complexity: string } | null>(null);

  const runProfiler = () => {
    setIsProfiling(true);
    setResults(null);
    
    // Simulate server-side AST profiling delay
    setTimeout(() => {
      const codeStr = code.toLowerCase();
      const hasSetsOrMaps = codeStr.includes('new set') || codeStr.includes('new map') || codeStr.includes('.has(');
      const hasNestedLoops = (codeStr.match(/for/g) || []).length > 1 || (codeStr.includes('.filter') && codeStr.includes('.includes'));
      
      if (hasSetsOrMaps) {
        setResults({ status: 'good', cpu: 4, energy: 3, co2: 0.4, complexity: 'O(1)' });
      } else if (hasNestedLoops) {
        setResults({ status: 'bad', cpu: 85, energy: 142, co2: 18.5, complexity: 'O(N²)' });
      } else {
        setResults({ status: 'avg', cpu: 45, energy: 60, co2: 7.2, complexity: 'O(N)' });
      }
      setIsProfiling(false);
    }, 1500);
  };

  const handleAutoOptimize = () => {
    setCode(GOOD_CODE);
    setResults(null); // Clear previous results to prompt a re-run
  };

  const handleReset = () => {
    setCode(BAD_CODE);
    setResults(null);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl mt-8 relative overflow-hidden">
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
            <Code2 className="text-indigo-400 h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Live Code Carbon Profiler</h2>
            <p className="text-sm text-slate-400">Analyze and optimize physical footprint</p>
          </div>
        </div>
        <button 
          onClick={runProfiler}
          disabled={isProfiling}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg shadow-indigo-900/20"
        >
          {isProfiling ? (
            <span className="animate-pulse">Analyzing AST...</span>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              Run Benchmark
            </>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 relative z-10">
        {/* Interactive Code Editor */}
        <div className="lg:col-span-8 bg-[#0b1120] rounded-xl border border-slate-700 overflow-hidden flex flex-col focus-within:border-indigo-500 transition-colors">
          <div className="bg-slate-800/80 px-4 py-2 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-mono text-slate-300">searchLogic.ts</span>
            </div>
            
            {/* The Magic Assistant Buttons */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handleReset}
                className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700 rounded transition-colors"
                title="Reset Code"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button 
                onClick={handleAutoOptimize}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-xs font-bold transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Auto-Optimize
              </button>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck="false"
            className="flex-1 w-full bg-transparent text-slate-300 font-mono text-sm p-4 focus:outline-none resize-none h-[200px]"
            placeholder="Write your JavaScript/TypeScript function here..."
          />
        </div>

        {/* Dynamic Results Panel */}
        <div className="lg:col-span-4 flex flex-col">
          {results ? (
            <div className={`flex-1 rounded-xl border p-6 flex flex-col justify-center animate-in fade-in zoom-in duration-300 ${
              results.status === 'bad' ? 'bg-rose-950/20 border-rose-900/50' : 
              results.status === 'good' ? 'bg-emerald-950/20 border-emerald-900/50' : 
              'bg-amber-950/20 border-amber-900/50'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Analysis Results</h3>
                <span className={`text-xs font-bold px-2 py-1 rounded-md border ${
                  results.status === 'bad' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 
                  results.status === 'good' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                  'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}>
                  {results.complexity}
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-400 flex items-center gap-2"><Cpu className="w-4 h-4"/> CPU Load</p>
                  <p className={`text-xl font-bold ${results.status === 'bad' ? 'text-rose-400' : 'text-emerald-400'}`}>{results.cpu}%</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-400 flex items-center gap-2"><Zap className="w-4 h-4"/> Energy Used</p>
                  <p className={`text-xl font-bold ${results.status === 'bad' ? 'text-rose-400' : 'text-emerald-400'}`}>{results.energy} Ws</p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
                  <p className="text-sm text-slate-400 flex items-center gap-2">
                    {results.status === 'good' ? <CheckCircle className="w-4 h-4 text-emerald-500"/> : <Flame className="w-4 h-4 text-rose-500"/>} 
                    Carbon Emitted
                  </p>
                  <p className={`text-2xl font-bold font-mono tracking-tight ${results.status === 'bad' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {results.co2}g CO₂
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col items-center justify-center text-center">
              <Code2 className="w-12 h-12 text-slate-700 mb-4" />
              <h3 className="text-slate-400 font-medium">Ready for Analysis</h3>
              <p className="text-sm text-slate-500 mt-2">Click Run Benchmark to analyze the physical carbon footprint of your code.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}