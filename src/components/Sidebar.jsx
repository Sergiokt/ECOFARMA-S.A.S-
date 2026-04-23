import React from 'react';
import { FiHome, FiBox, FiMapPin, FiSettings, FiUser } from 'react-icons/fi';

const Sidebar = ({ currentTab, setCurrentTab }) => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <FiBox size={28} />
        EcoFarma BI
      </div>
      
      <nav>
        <button 
          className={`nav-item ${currentTab === 'resumen' ? 'active' : ''}`}
          onClick={() => setCurrentTab('resumen')}
          style={{ width: '100%', textAlign: 'left', border: 'none', background: currentTab === 'resumen' ? 'var(--primary)' : 'transparent', fontSize:'1rem' }}
        >
          <FiHome size={20} />
          <span>Resumen Ejecutivo</span>
        </button>
        <button 
          className={`nav-item ${currentTab === 'inventario' ? 'active' : ''}`}
          onClick={() => setCurrentTab('inventario')}
          style={{ width: '100%', textAlign: 'left', border: 'none', background: currentTab === 'inventario' ? 'var(--primary)' : 'transparent', fontSize:'1rem' }}
        >
          <FiBox size={20} />
          <span>Análisis de Inventarios</span>
        </button>
        <button 
          className={`nav-item ${currentTab === 'tiendas' ? 'active' : ''}`}
          onClick={() => setCurrentTab('tiendas')}
          style={{ width: '100%', textAlign: 'left', border: 'none', background: currentTab === 'tiendas' ? 'var(--primary)' : 'transparent', fontSize:'1rem' }}
        >
          <FiMapPin size={20} />
          <span>Detalle por Tienda</span>
        </button>
      </nav>

      <div className="user-profile">
        <div className="avatar">CR</div>
        <div>
          <h4 style={{fontSize: '0.875rem', fontWeight:'600'}}>Carlos R.</h4>
          <p style={{fontSize: '0.75rem', color: 'var(--text-light)'}}>Jefe de Tienda</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
