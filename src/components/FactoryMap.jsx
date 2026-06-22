import React from 'react';
import { Cpu, Power, Settings2, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function FactoryMap({ sim }) {
  const { equipments, toggleEquipment } = sim;

  return (
    <div className="panel area-left">
      <div className="panel-header">
        <Settings2 size={18} /> Layout & Controls
      </div>
      
      <div className="flex flex-col gap-4 mt-4">
        {equipments.map(eq => (
          <div key={eq.id} style={{
            padding: '12px',
            backgroundColor: 'var(--bg-panel-light)',
            borderRadius: '8px',
            border: `1px solid ${eq.status === 'error' ? 'var(--neon-red)' : 'var(--border-color)'}`,
            boxShadow: eq.status === 'error' ? 'var(--glow-red)' : 'none'
          }}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Cpu size={16} className={eq.status === 'running' ? 'text-blue' : (eq.status === 'error' ? 'text-red' : 'text-muted')} />
                <span className="font-bold text-sm">{eq.name}</span>
              </div>
              <button 
                onClick={() => toggleEquipment(eq.id)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: eq.on ? 'var(--neon-green)' : 'var(--text-muted)'
                }}
              >
                <Power size={18} />
              </button>
            </div>
            
            <div className="mt-2 text-xs text-muted flex justify-between">
              <span>Temp: {eq.temp.toFixed(1)}°C</span>
              <span>Speed: {eq.speed}%</span>
            </div>
            
            <div className="mt-2 flex items-center gap-2 text-xs font-bold" style={{
              color: eq.status === 'error' ? 'var(--neon-red)' : (eq.status === 'running' ? 'var(--neon-green)' : 'var(--text-muted)')
            }}>
              {eq.status === 'error' ? <AlertTriangle size={12}/> : <CheckCircle2 size={12}/>}
              {eq.status.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
