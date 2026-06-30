import { CloudFog } from "lucide-react";

export default function Header() {
  return (
    <header className="max-w-7xl mx-auto mb-8 pt-6">
      <h1 className="text-4xl font-bold tracking-tight text-white flex items-center gap-3">
        <div className="p-2 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
          <CloudFog className="text-cyan-400 h-8 w-8" />
        </div>
        Carbon-Aware Middleware
        <span className="text-slate-500 font-light hidden sm:inline ml-2">| Orchestration Dashboard</span>
      </h1>
      <p className="text-slate-400 mt-3 text-lg font-light">
        Real-time temporal load balancing for sustainable cloud architecture.
      </p>
    </header>
  );
}