import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FiDollarSign, FiPercent, FiAlertTriangle, FiActivity } from 'react-icons/fi';
import { mockRevenueHistory, mockSalesByCategory, globalKpis } from '../data/mockData';

const ExecutiveSummary = () => {
  return (
    <div className="summary-view" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="glass-card">
          <div className="kpi-title"><FiDollarSign color="var(--success)" /> Ingresos Totales (2025)</div>
          <div className="kpi-value">${globalKpis.totalIngresos}M</div>
        </div>
        <div className="glass-card">
          <div className="kpi-title"><FiPercent color="var(--primary)" /> Margen Promedio</div>
          <div className="kpi-value">{globalKpis.margenPromedio}%</div>
        </div>
        <div className="glass-card">
          <div className="kpi-title"><FiAlertTriangle color="var(--danger)" /> Total Quiebres (2025)</div>
          <div className="kpi-value">{globalKpis.totalQuiebres.toLocaleString()}</div>
        </div>
        <div className="glass-card">
          <div className="kpi-title"><FiActivity color="var(--warning)" /> Tasa de Quiebre</div>
          <div className="kpi-value">{globalKpis.tasaQuiebre}%</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Gráfico de Líneas - Evolución de Ingresos */}
        <div className="glass-card" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>Evolución de Ingresos (M) - 2022 a 2025</h3>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={mockRevenueHistory}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month" stroke="var(--text-light)" />
              <YAxis stroke="var(--text-light)" />
              <Tooltip 
                contentStyle={{ background: 'var(--glass-bg)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px solid var(--glass-border)' }} 
              />
              <Legend />
              <Line type="monotone" dataKey="2022" name="2022" stroke="#94a3b8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="2023" name="2023" stroke="#64748b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="2024" name="2024" stroke="var(--warning)" strokeWidth={2} />
              <Line type="monotone" dataKey="2025" name="2025" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Barras - Ventas por Categoría */}
        <div className="glass-card" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>Ventas por Categoría</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={mockSalesByCategory} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} horizontal={true} vertical={false} />
              <XAxis type="number" stroke="var(--text-light)" />
              <YAxis dataKey="name" type="category" stroke="var(--text-light)" fontSize="0.8rem" />
              <Tooltip 
                cursor={{fill: 'rgba(0,0,0,0.05)'}} 
                contentStyle={{ background: 'var(--surface)', borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} 
              />
              <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]} barSize={24} name="Ventas (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
    </div>
  );
};

export default ExecutiveSummary;
