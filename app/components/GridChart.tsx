import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { gridData } from "../data/gridData";
import { Clock, Zap } from "lucide-react";

type ChartProps = { currentHour: number; isPeak: boolean; isGreen: boolean };

// 1. We create a Custom Tooltip component to handle the dynamic colors
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const intensity = payload[0].value;
    
    // Dynamic color logic based on the intensity value
    let colorClass = "text-amber-400"; // Moderate (Yellow)
    let indicatorText = "Moderate Load";

    if (intensity > 70) {
      colorClass = "text-rose-400"; // High (Red)
      indicatorText = "Peak Load";
    } else if (intensity <= 40) {
      colorClass = "text-emerald-400"; // Low (Green)
      indicatorText = "Green Window";
    }

    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-2xl shadow-black/50 backdrop-blur-md">
        <p className="text-slate-300 font-medium mb-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-400" />
          Time: {label.toString().padStart(2, '0')}:00
        </p>
        <div className="flex flex-col gap-1">
          <p className={`text-lg font-bold flex items-center gap-2 ${colorClass}`}>
            <Zap className="w-4 h-4" />
            {intensity} gCO₂/kWh
          </p>
          <p className={`text-xs font-bold uppercase tracking-wider ${colorClass} opacity-80`}>
            {indicatorText}
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export default function GridChart({ currentHour, isPeak, isGreen }: ChartProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl shadow-blue-900/10 relative overflow-hidden">
      <div className="flex justify-between items-center mb-6 relative z-10">
        <h2 className="text-lg font-semibold text-slate-200 tracking-wide">National Grid Carbon Intensity (gCO₂/kWh)</h2>
        <div className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors border ${
          isPeak ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : 
          isGreen ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : 
          "bg-amber-500/10 text-amber-400 border-amber-500/20"
        }`}>
          <Clock className="w-4 h-4" />
          {currentHour.toString().padStart(2, '0')}:00 
          {isPeak && " (PEAK LOAD)"}
          {isGreen && " (GREEN WINDOW)"}
        </div>
      </div>
      
      <div className="h-[280px] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={gridData}>
            <defs>
              <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="hour" stroke="#475569" tickFormatter={(t) => `${t}:00`} tick={{fontSize: 12}} />
            <YAxis stroke="#475569" tick={{fontSize: 12}} />
            
            {/* 2. We use the Custom Tooltip here */}
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ stroke: '#475569', strokeWidth: 1, strokeDasharray: '4 4' }} 
            />
            
            <ReferenceLine x={currentHour} stroke="#38bdf8" strokeDasharray="3 3" label={{ position: 'top', value: 'CURRENT', fill: '#38bdf8', fontSize: 12 }} />
            <Area type="monotone" dataKey="intensity" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorIntensity)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}