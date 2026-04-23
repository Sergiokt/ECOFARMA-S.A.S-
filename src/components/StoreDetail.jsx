import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockStores, storeHistories } from '../data/mockData';
import { FiMapPin, FiTrendingUp, FiAlertOctagon } from 'react-icons/fi';

const StoreDetail = () => {
  const [selectedStoreId, setSelectedStoreId] = useState(mockStores[0].id);
  const activeStore = mockStores.find(s => s.id === selectedStoreId);

  // Usar el historial real generado por Python
  const storeHistory = storeHistories[selectedStoreId] || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Selector de Tienda */}
      <div className="glass-card" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {mockStores.map(store => (
          <button
            key={store.id}
            onClick={() => setSelectedStoreId(store.id)}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              border: selectedStoreId === store.id ? '2px solid var(--primary)' : '1px solid #e2e8f0',
              background: selectedStoreId === store.id ? 'var(--primary)' : 'var(--surface)',
              color: selectedStoreId === store.id ? 'white' : 'var(--text-dark)',
              fontWeight: '600',
              cursor: 'pointer',
              minWidth: '120px',
              transition: 'all 0.2s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            <span>{store.id}</span>
            <span style={{ fontSize: '0.75rem', fontWeight: '400', opacity: 0.9 }}>{store.city}</span>
          </button>
        ))}
      </div>

      {/* Info Header */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
        <div className="glass-card" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <div style={{padding: '1rem', background: 'var(--primary)', borderRadius: '12px', color: 'white'}}><FiMapPin size={24}/></div>
          <div>
            <h4 style={{color: 'var(--text-light)', fontSize: '0.85rem'}}>Ubicación</h4>
            <h2 style={{color: 'var(--text-dark)'}}>{activeStore.city} - Tienda Principal</h2>
          </div>
        </div>
        <div className="glass-card" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <div style={{padding: '1rem', background: 'var(--success)', borderRadius: '12px', color: 'white'}}><FiTrendingUp size={24}/></div>
          <div>
            <h4 style={{color: 'var(--text-light)', fontSize: '0.85rem'}}>Ventas Anuales Estimadas</h4>
            <h2 style={{color: 'var(--text-dark)'}}>${activeStore.sales}M</h2>
          </div>
        </div>
        <div className="glass-card" style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <div style={{padding: '1rem', background: 'var(--danger)', borderRadius: '12px', color: 'white'}}><FiAlertOctagon size={24}/></div>
          <div>
            <h4 style={{color: 'var(--text-light)', fontSize: '0.85rem'}}>Frecuencia de Quiebres</h4>
            <h2 style={{color: 'var(--text-dark)'}}>{activeStore.stockouts} incidentes</h2>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        <div className="glass-card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>Evolución de Ventas Local (Últimos 6 Meses)</h3>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={storeHistory}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month" stroke="var(--text-light)" fontSize="0.8rem" />
              <YAxis stroke="var(--text-light)" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Line type="monotone" dataKey="sales" name="Ventas (M)" stroke="var(--success)" strokeWidth={3} dot={{r: 5}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card" style={{ height: '350px' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>Historial de Quiebres Locales</h3>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={storeHistory}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false}/>
              <XAxis dataKey="month" stroke="var(--text-light)" fontSize="0.8rem" />
              <YAxis stroke="var(--text-light)" />
              <Tooltip cursor={{fill: 'rgba(239, 68, 68, 0.05)'}} />
              <Bar dataKey="stockouts" fill="var(--danger)" name="Quiebres" radius={[4,4,0,0]} barSize={30}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default StoreDetail;
