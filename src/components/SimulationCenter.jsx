import React from 'react';
import { Activity } from 'lucide-react';

export default function SimulationCenter({ sim }) {
  const { items, equipments } = sim;

  return (
    <div className="panel area-center">
      <div className="panel-header" style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 10 }}>
        <Activity size={18} /> Production Line
      </div>

      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '50%', left: 0, right: 0, height: '4px',
        backgroundColor: 'var(--border-color)', transform: 'translateY(-50%)',
        boxShadow: '0 0 10px rgba(255,255,255,0.1)'
      }}></div>

      {/* Equipments Visuals */}
      <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', transform: 'translateY(-50%)', display: 'flex', justifyContent: 'space-between', padding: '0 10%' }}>
        {equipments.map((eq, i) => {
          const leftPos = i === 0 ? '10%' : i === 1 ? '30%' : i === 2 ? '60%' : '85%';
          const color = eq.status === 'error' ? 'var(--neon-red)' : (eq.status === 'running' ? 'var(--neon-blue)' : 'var(--text-muted)');
          const glow = eq.status === 'error' ? 'var(--glow-red)' : (eq.status === 'running' ? 'var(--glow-blue)' : 'none');
          
          return (
            <div key={eq.id} style={{
              position: 'absolute',
              left: leftPos,
              top: '-40px',
              width: '60px',
              height: '60px',
              backgroundColor: 'var(--bg-panel)',
              border: `2px solid ${color}`,
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: glow,
              zIndex: 5,
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '10px', fontWeight: 'bold', color: color, textAlign: 'center', lineHeight: '1.2' }}>
                {eq.name.split(' ')[0]}
              </div>
              {eq.status === 'running' && (
                <div style={{
                  width: '4px', height: '4px', backgroundColor: 'var(--neon-green)', borderRadius: '50%', marginTop: '4px',
                  animation: 'pulse-glow 1s infinite'
                }}></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Items on Conveyor */}
      {items.map(item => {
        let color = '#fff';
        let glow = 'none';
        if (item.state === 'raw') {
          color = 'var(--text-muted)';
        } else if (item.state === 'assembled') {
          color = 'var(--neon-yellow)';
          glow = 'var(--glow-yellow)';
        } else if (item.state === 'scanned') {
          color = 'var(--neon-green)';
          glow = 'var(--glow-green)';
        } else if (item.state === 'defective') {
          color = 'var(--neon-red)';
          glow = 'var(--glow-red)';
        }

        return (
          <div key={item.id} style={{
            position: 'absolute',
            top: '50%',
            left: `${item.progress}%`,
            transform: 'translate(-50%, -50%)',
            width: '20px',
            height: '20px',
            backgroundColor: color,
            borderRadius: item.state === 'raw' ? '50%' : '4px',
            boxShadow: glow,
            transition: 'left 0.1s linear',
            zIndex: 10
          }}></div>
        );
      })}
    </div>
  );
}
