import React from 'react';
import { FiAlertCircle, FiTrendingDown, FiPackage } from 'react-icons/fi';

const KPICards = ({ criticalCount, totalStockValue }) => {
  return (
    <div className="kpi-grid">
      <div className="glass-card">
        <div className="kpi-title">
          <FiAlertCircle color="var(--danger)" />
          Atención Requerida (Reorden)
        </div>
        <div className="kpi-value pulse">{criticalCount} <span style={{fontSize:'1rem', fontWeight:'500', color:'var(--text-light)'}}>productos</span></div>
      </div>

      <div className="glass-card">
        <div className="kpi-title">
          <FiTrendingDown color="var(--warning)" />
          Mermas por vencimiento (Est.)
        </div>
        <div className="kpi-value">2.4%</div>
      </div>

      <div className="glass-card">
        <div className="kpi-title">
          <FiPackage color="var(--success)" />
          Nivel de Servicio (Bodega)
        </div>
        <div className="kpi-value">94.5%</div>
      </div>
    </div>
  );
};

export default KPICards;
