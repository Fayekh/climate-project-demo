"use client";

import { useState, useEffect } from "react";
import Header from "./components/Header";
import GridChart from "./components/GridChart";
import StandardNode from "./components/StandardNode";
import CarbonAwareNode from "./components/CarbonAwareNode";
import CodeProfiler from "./components/CodeProfiler"; // <-- IMPORT HERE
import { gridData } from "./data/gridData";

export default function Dashboard() {
  // ... (Keep all your existing state and useEffect logic exactly as it is) ...
  const [currentHour, setCurrentHour] = useState(18); 
  const [standardLogs, setStandardLogs] = useState<{ id: number; hour: number; co2: number }[]>([]);
  const [middlewareQueue, setMiddlewareQueue] = useState<{ id: number; addedAt: number }[]>([]);
  const [middlewareLogs, setMiddlewareLogs] = useState<{ id: number; hour: number; co2: number }[]>([]);
  
  const currentGrid = gridData[currentHour];
  const isPeak = currentGrid.intensity > 70;
  const isGreen = currentGrid.intensity <= 40;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHour((prev) => (prev + 1) % 24);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isGreen && middlewareQueue.length > 0) {
      const processed = middlewareQueue.map((task) => ({
        id: task.id,
        hour: currentHour,
        co2: currentGrid.intensity,
      }));
      setMiddlewareLogs((prev) => [...processed, ...prev]);
      setMiddlewareQueue([]); 
    }
  }, [currentHour, isGreen, middlewareQueue, currentGrid.intensity]);

  const handleStandardTrigger = () => {
    setStandardLogs((prev) => [{ id: Date.now(), hour: currentHour, co2: currentGrid.intensity }, ...prev]);
  };

  const handleMiddlewareTrigger = () => {
    if (isGreen) {
      setMiddlewareLogs((prev) => [{ id: Date.now(), hour: currentHour, co2: currentGrid.intensity }, ...prev]);
    } else {
      setMiddlewareQueue((prev) => [...prev, { id: Date.now(), addedAt: currentHour }]);
    }
  };

  const handleForceTrigger = () => {
    setMiddlewareLogs((prev) => [{ 
      id: Date.now(), 
      hour: currentHour, 
      co2: currentGrid.intensity, 
      isForced: true // This flags it as an emergency in the UI
    }, ...prev]);
  };

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 p-6 sm:p-10 font-sans selection:bg-cyan-500/30">
      <Header />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Full width chart */}
          <div className="col-span-1 lg:col-span-2">
            <GridChart currentHour={currentHour} isPeak={isPeak} isGreen={isGreen} />
          </div>
          
          {/* The two comparison columns */}
          <StandardNode onTrigger={handleStandardTrigger} logs={standardLogs} />
          <CarbonAwareNode 
            onTrigger={handleMiddlewareTrigger} 
            onForceTrigger={handleForceTrigger} 
            logs={middlewareLogs} 
            queue={middlewareQueue} 
          />
        </div>

        {/* ADD THE PROFILER HERE AT THE BOTTOM */}
        <CodeProfiler />
      </div>
    </main>
  );
}