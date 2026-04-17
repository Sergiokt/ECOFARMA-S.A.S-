import React from 'react';
import { FiHome, FiBox, FiTrendingUp, FiSettings, FiUser } from 'react-icons/fi';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <FiBox size={28} />
        EcoFarma
      </div>
      
      <nav>
        <a href="#" className="nav-item active">
          <FiHome size={20} />
          <span>Dashboard</span>
        </a>
        <a href="#" className="nav-item">
          <FiTrendingUp size={20} />
          <span>Reportes</span>
        </a>
        <a href="#" className="nav-item">
          <FiSettings size={20} />
          <span>Configuración</span>
        </a>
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
