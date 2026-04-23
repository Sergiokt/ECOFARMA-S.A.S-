import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Datatable from './Datatable'; // Reusing the Datatable component we had
import { FiTrendingDown } from 'react-icons/fi';

const InventoryAnalysis = ({ products, activeCategory }) => {
  // We mock a top 5 stockouts chart using the products data
  const topStockouts = [...products].sort((a, b) => b.stockouts - a.stockouts).slice(0, 5);

  // We mock the stock vs sales chart
  const stockVsSalesData = products.slice(0, 6).map(p => ({
    name: p.name.split(' ')[0], // short name
    stockPromedio: p.avgStock,
    ventasDiarias: p.avgDailySales * 30, // Ventas mensuales
    quiebres: p.stockouts
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Gráfico Combinado */}
        <div className="glass-card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>Ventas vs Stock Promedio por Producto</h3>
          <ResponsiveContainer width="100%" height="90%">
            <ComposedChart data={stockVsSalesData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="name" stroke="var(--text-light)" fontSize="0.8rem" />
              <YAxis stroke="var(--text-light)" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Legend />
              <Bar dataKey="ventasDiarias" name="Ventas Mensuales" fill="var(--primary)" barSize={20} radius={[4,4,0,0]} />
              <Line type="monotone" dataKey="stockPromedio" name="Stock Promedio" stroke="var(--secondary)" strokeWidth={3} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Embudo Top Quiebres (Bar Chart Inverso Simulado) */}
        <div className="glass-card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', fontSize: '1.1rem', display: 'flex', alignItems:'center', gap:'0.5rem' }}>
            <FiTrendingDown color="var(--danger)" /> Top Productos Críticos (Quiebres)
          </h3>
          <ResponsiveContainer width="100%" height="90%">
            <ComposedChart layout="vertical" data={topStockouts} margin={{ left: 50 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} horizontal={true} vertical={false} />
              <XAxis type="number" stroke="var(--text-light)" />
              <YAxis dataKey="name" type="category" stroke="var(--text-light)" fontSize="0.75rem" />
              <Tooltip cursor={{fill: 'rgba(239, 68, 68, 0.05)'}} />
              <Bar dataKey="stockouts" fill="var(--danger)" radius={[0,4,4,0]} name="Quiebres (Mes)" barSize={20} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>Matriz de Reposición y Alertas</h3>
        {/* We use Datatable for the matrix table as originally designed */}
        <Datatable products={products} activeCategory={activeCategory} />
      </div>
    </div>
  );
};

export default InventoryAnalysis;
