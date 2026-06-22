import React from 'react';
import { BarChart2, Package, XCircle, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ sim }) {
  const { stats, history } = sim;

  const total = stats.produced + stats.defects;
  const defectRate = total === 0 ? 0 : ((stats.defects / total) * 100).toFixed(1);

  return (
    <div className="panel area-right">
      <div className="panel-header">
        <BarChart2 size={18} /> KPI Dashboard
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center p-3" style={{ backgroundColor: 'var(--bg-panel-light)', borderRadius: '8px' }}>
          <div className="flex items-center gap-2">
            <Package size={16} className="text-green" />
            <span className="text-sm">Produced</span>
          </div>
          <span className="text-lg font-bold text-green">{stats.produced}</span>
        </div>

        <div className="flex justify-between items-center p-3" style={{ backgroundColor: 'var(--bg-panel-light)', borderRadius: '8px' }}>
          <div className="flex items-center gap-2">
            <XCircle size={16} className="text-red" />
            <span className="text-sm">Defects</span>
          </div>
          <span className="text-lg font-bold text-red">{stats.defects}</span>
        </div>

        <div className="flex justify-between items-center p-3" style={{ backgroundColor: 'var(--bg-panel-light)', borderRadius: '8px' }}>
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-yellow" />
            <span className="text-sm">Defect Rate</span>
          </div>
          <span className="text-lg font-bold text-yellow">{defectRate}%</span>
        </div>
      </div>

      <div style={{ flex: 1, marginTop: '16px', minHeight: '150px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickFormatter={(tick) => `T${tick}`}/>
            <YAxis stroke="var(--text-muted)" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-panel)', borderColor: 'var(--border-color)' }} />
            <Line type="monotone" dataKey="produced" stroke="var(--neon-green)" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="defects" stroke="var(--neon-red)" strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
