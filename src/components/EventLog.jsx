import React from 'react';
import { Terminal, AlertCircle, Info, CheckCircle } from 'lucide-react';

export default function EventLog({ sim }) {
  const { logs } = sim;

  return (
    <div className="panel area-bottom">
      <div className="panel-header" style={{ marginBottom: '8px' }}>
        <Terminal size={18} /> System Logs
      </div>
      
      <div style={{ height: 'calc(100% - 30px)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {logs.map((log, i) => {
          let Icon = Info;
          let color = 'var(--text-muted)';
          
          if (log.type === 'error') {
            Icon = AlertCircle;
            color = 'var(--neon-red)';
          } else if (log.type === 'warning') {
            Icon = AlertCircle;
            color = 'var(--neon-yellow)';
          } else if (log.type === 'success') {
            Icon = CheckCircle;
            color = 'var(--neon-green)';
          } else {
            color = 'var(--neon-blue)';
          }

          return (
            <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '4px 8px', borderRadius: '4px', backgroundColor: i % 2 === 0 ? 'var(--bg-panel-light)' : 'transparent' }}>
              <span className="text-xs text-muted" style={{ minWidth: '65px' }}>{log.time}</span>
              <Icon size={14} style={{ color, marginTop: '2px' }} />
              <span className="text-sm" style={{ color: 'var(--text-main)' }}>{log.msg}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
