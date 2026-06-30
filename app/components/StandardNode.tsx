import { Server, AlertTriangle } from "lucide-react";

type Props = { onTrigger: () => void; logs: { id: number; hour: number; co2: number }[] };

export default function StandardNode({ onTrigger, logs }: Props) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col shadow-xl">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-slate-800 rounded-xl shadow-inner border border-slate-700 text-slate-300">
          <Server className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-100">Standard Architecture</h3>
          <p className="text-sm text-slate-400">"Carbon-Blind" Immediate Execution</p>
        </div>
      </div>

      <button 
        onClick={onTrigger}
        className="w-full py-4 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 transition-all rounded-xl font-semibold flex items-center justify-center gap-2 border border-slate-700 text-slate-200 hover:shadow-lg hover:shadow-slate-900/50"
      >
        <AlertTriangle className="w-5 h-5 text-rose-400" />
        Trigger Heavy Task (Backup)
      </button>

      <div className="mt-6 flex-1 bg-[#090e17] rounded-xl p-4 overflow-y-auto h-[260px] border border-slate-800/80 scrollbar-thin">
        <h4 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-widest">Execution Logs</h4>
        <div className="flex flex-col gap-2">
          {logs.map((log) => (
            <div key={log.id} className="flex justify-between items-center p-3 rounded-lg bg-slate-800/50 border-l-2 border-rose-500 text-slate-300">
              <span className="text-sm">Executed at {log.hour}:00</span>
              <span className="text-rose-400 font-mono font-bold tracking-tight">{log.co2}g CO₂</span>
            </div>
          ))}
          {logs.length === 0 && <p className="text-slate-600 text-sm italic">Awaiting trigger...</p>}
        </div>
      </div>
    </div>
  );
}