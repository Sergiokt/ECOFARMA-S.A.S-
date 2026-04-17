import React from 'react';
import { calculateReorderPoint } from '../data/mockData';

const Datatable = ({ products, activeCategory }) => {
  
  // Filter products by category if needed
  const filtered = activeCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  // Filter only items that reached reorder point and sort by priority (lowest stock margin)
  const reorderList = filtered.map(p => {
    const minPoint = calculateReorderPoint(p.avgDailySales, p.leadTimeDays);
    return { ...p, minPoint };
  }).filter(p => p.currentStock <= p.minPoint)
    .sort((a, b) => (a.currentStock - a.minPoint) - (b.currentStock - b.minPoint)); // closest to 0 or negative first

  if (reorderList.length === 0) {
    return (
      <div className="table-container" style={{padding: '2rem', textAlign: 'center', color: 'var(--text-light)'}}>
        No hay productos en estado crítico para esta categoría.
      </div>
    );
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Stock Actual</th>
            <th>Punto Mínimo</th>
            <th>Faltante Est.</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {reorderList.map((item) => {
            const isOut = item.currentStock <= 0;
            const statusClass = isOut ? 'status-danger' : 'status-warning';
            const statusText = isOut ? 'Agotado' : 'Reorden Urgente';
            const quantityToOrder = item.minPoint - item.currentStock;

            return (
              <tr key={item.id}>
                <td style={{fontWeight: '500'}}>{item.name} <br/><span style={{fontSize:'0.75rem', color:'var(--text-light)'}}>ID: {item.id}</span></td>
                <td>{item.category}</td>
                <td style={{fontWeight: '700'}}>{Math.max(item.currentStock, 0)}</td>
                <td>{item.minPoint}</td>
                <td>{quantityToOrder > 0 ? `+${quantityToOrder}` : 0} uds.</td>
                <td>
                  <span className={`status-badge ${statusClass}`}>
                    {statusText}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Datatable;
