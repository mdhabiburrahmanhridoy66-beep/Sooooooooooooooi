
import React, { useState, useEffect } from 'react';
import { SystemState } from '../types';

const StatusBoard: React.FC = () => {
  const [state, setState] = useState<SystemState>({
    cpuUsage: 14,
    memoryUsage: 42,
    latency: 120,
    encryptionStatus: 'ACTIVE'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        cpuUsage: Math.floor(Math.random() * 100),
        memoryUsage: Math.min(100, prev.memoryUsage + (Math.random() * 2 - 1)),
        latency: 50 + Math.floor(Math.random() * 200)
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const ProgressBar = ({ value, color }: { value: number; color: string }) => (
    <div className="w-full bg-black border border-green-900 h-2 mt-1">
      <div 
        className={`h-full ${color} transition-all duration-1000`} 
        style={{ width: `${value}%` }} 
      />
    </div>
  );

  return (
    <div className="hidden lg:flex flex-col w-64 border-l border-green-900 bg-black/50 p-4 space-y-6 select-none overflow-hidden">
      <div>
        <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-2">Node Info</h3>
        <p className="text-[10px] text-green-500">ID: CN-294-B</p>
        <p className="text-[10px] text-green-500">UPLINK: CLOUD-ALPHA</p>
        <p className="text-[10px] text-green-500">LOCATION: UNKNOWN</p>
      </div>

      <div>
        <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">CPU LOAD</h3>
        <ProgressBar value={state.cpuUsage} color="bg-green-500" />
        <span className="text-[10px] text-green-600">{state.cpuUsage}%</span>
      </div>

      <div>
        <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">MEM SYNC</h3>
        <ProgressBar value={state.memoryUsage} color="bg-cyan-500" />
        <span className="text-[10px] text-green-600">{Math.round(state.memoryUsage)}%</span>
      </div>

      <div>
        <h3 className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">LATENCY</h3>
        <div className="text-xl font-bold text-green-400">{state.latency}ms</div>
      </div>

      <div className="mt-auto pt-4 border-t border-green-900">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-green-400 uppercase">Secure Link: {state.encryptionStatus}</span>
        </div>
      </div>

      <div className="text-[9px] text-green-900 opacity-50 font-mono">
        © 1997-202X CYBERDYNE SYSTEMS. ALL RIGHTS RESERVED.
      </div>
    </div>
  );
};

export default StatusBoard;
