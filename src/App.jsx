import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Datatable from './components/Datatable'; // Mantener si lo usamos directamente fuera del InventoryAnalysis, though InventoryAnalysis embeds it. We will just pass it products
import ExecutiveSummary from './components/ExecutiveSummary';
import InventoryAnalysis from './components/InventoryAnalysis';
import StoreDetail from './components/StoreDetail';
import { generateMockProducts, CATEGORIES } from './data/mockData';

function App() {
  const [currentTab, setCurrentTab] = useState('resumen');
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());

  // Initialize catalog
  useEffect(() => {
    setProducts(generateMockProducts());
  }, []);

  // Simulate real-time sales every 10 seconds to show dynamic movement for the datatable
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(prevProducts => {
        return prevProducts.map(p => {
          const randomSale = Math.floor(Math.random() * 2);
          const newStock = Math.max(0, p.currentStock - randomSale);
          return { ...p, currentStock: newStock };
        });
      });
      setLastUpdate(new Date().toLocaleTimeString());
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (currentTab) {
      case 'resumen':
        return <ExecutiveSummary />;
      case 'inventario':
        return (
          <>
            <div className="dashboard-tools">
              <div className="filters-group">
                {['Todos', ...CATEGORIES].map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <button style={{
                background: 'var(--primary)',
                color: 'white', border: 'none',
                padding: '0.5rem 1.5rem',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '600'
              }}>
                Aprobar Orden a Bodega
              </button>
            </div>
            <InventoryAnalysis products={products} activeCategory={activeCategory} />
          </>
        );
      case 'tiendas':
        return <StoreDetail />;
      default:
        return <ExecutiveSummary />;
    }
  };

  const getTitle = () => {
    if (currentTab === 'resumen') return "Resumen Ejecutivo";
    if (currentTab === 'inventario') return "Análisis de Inventarios";
    if (currentTab === 'tiendas') return "Detalle por Tienda";
  };

  return (
    <div className="app-container">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      <main className="main-content">
        <div className="header">
          <div>
            <h1>{getTitle()}</h1>
            <p>EcoFarma S.A.S — <span style={{ color: 'var(--success)', fontWeight: '500' }}>Última act. {lastUpdate}</span></p>
          </div>
        </div>

        {renderContent()}

      </main>
    </div>
  );
}

export default App;
