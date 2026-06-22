import React from 'react';
import { Play, Pause, RotateCcw, Zap } from 'lucide-react';

export default function TopBar({ sim }) {
  const { isRunning, setIsRunning, reset, speed, setSpeed, optimize, tick } = sim;

  return (
    <div className="panel area-top">
      <div className="flex items-center gap-4">
        <Zap className="text-blue" size={28} />
        <h1 className="text-xl font-bold" style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '2px' }}>
          Smart Factory <span className="text-blue">Nexus</span>
        </h1>
        <div style={{ marginLeft: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '12px', height: '12px', borderRadius: '50%',
            backgroundColor: isRunning ? 'var(--neon-green)' : 'var(--neon-red)',
            boxShadow: isRunning ? 'var(--glow-green)' : 'var(--glow-red)'
          }} />
          <span className="text-sm text-muted">{isRunning ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-bold">TICK: {tick}</span>
        
        <div className="flex items-center gap-2" style={{ marginRight: '24px' }}>
          <span className="text-sm">Speed: {speed}x</span>
          <input 
            type="range" 
            min="1" max="10" step="1" 
            value={speed} 
            onChange={(e) => setSpeed(Number(e.target.value))} 
            style={{ width: '100px' }}
          />
        </div>

        <button className={`btn ${isRunning ? 'danger' : 'success'}`} onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? <><Pause size={16}/> Pause</> : <><Play size={16}/> Start</>}
        </button>
        <button className="btn" onClick={reset}>
          <RotateCcw size={16}/> Reset
        </button>
        <button className="btn primary" onClick={optimize}>
          Smart Optimize
        </button>
      </div>
    </div>
  );
}
