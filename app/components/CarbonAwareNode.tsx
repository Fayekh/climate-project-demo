import { Leaf, CheckCircle, Clock, Cpu, AlertOctagon } from "lucide-react";

type Props = { 
  onTrigger: () => void; 
  onForceTrigger: () => void; // <-- New prop for emergency
  logs: { id: number; hour: number; co2: number; isForced?: boolean }[]; // <-- Added isForced
  queue: { id: number; addedAt: number }[] 
};

export default function CarbonAwareNode({ onTrigger, onForceTrigger, logs, queue }: Props) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-cyan-950/40 border border-cyan-900/50 rounded-2xl p-6 flex flex-col relative overflow-hidden shadow-2xl shadow-cyan-900/20">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Cpu className="w-48 h-48 text-cyan-400" />
      </div>

      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="p-3 bg-cyan-500/20 border border-cyan-500/30 rounded-xl shadow-inner text-cyan-400">
          <Leaf className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-cyan-50">Carbon-Aware Node</h3>
          <p className="text-sm text-cyan-200/60">Intelligent Workload Orchestration</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 relative z-10">
        {/* Standard Carbon-Aware Trigger */}
        <button 
          onClick={onTrigger}
          className="w-full py-3.5 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white transition-all rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/50 border border-cyan-400/50"
        >
          Trigger Heavy Task (Optimized)
        </button>

        {/* Emergency Override Button */}
        <button 
          onClick={onForceTrigger}
          className="w-full py-2.5 bg-transparent hover:bg-rose-500/10 active:bg-rose-500/20 text-rose-400 transition-all rounded-xl font-semibold flex items-center justify-center gap-2 border border-rose-500/30 text-sm"
        >
          <AlertOctagon className="w-4 h-4" />
          Emergency Override (Force Execute)
        </button>
      </div>

      {queue.length > 0 && (
        <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 animate-pulse relative z-10">
          <p className="text-amber-400 text-sm font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {queue.length} Task(s) Queued — Waiting for Green Window
          </p>
        </div>
      )}

      <div className="mt-6 flex-1 bg-[#040812]/80 rounded-xl p-4 overflow-y-auto h-[260px] border border-cyan-900/50 relative z-10 backdrop-blur-sm scrollbar-thin">
        <h4 className="text-xs font-bold text-cyan-500/70 mb-3 uppercase tracking-widest">Execution Logs</h4>
        <div className="flex flex-col gap-2">
          {logs.map((log) => (
            <div key={log.id} className="flex justify-between items-center p-3 rounded-lg bg-cyan-950/40 border-l-2 border-cyan-400 text-cyan-50">
              <span className="text-sm flex items-center gap-2">
                {log.isForced ? <AlertOctagon className="w-4 h-4 text-rose-500" /> : <CheckCircle className="w-4 h-4 text-cyan-400" />}
                Executed at {log.hour}:00
                {log.isForced && <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded ml-1 font-bold">FORCED</span>}
              </span>
              <span className={`font-mono font-bold tracking-tight ${log.isForced ? 'text-rose-400' : 'text-cyan-400'}`}>
                {log.co2}g CO₂
              </span>
            </div>
          ))}
          {logs.length === 0 && <p className="text-cyan-700/50 text-sm italic">Awaiting optimized execution...</p>}
        </div>
      </div>
    </div>
  );
}