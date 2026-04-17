import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import KPICards from './components/KPICards';
import Datatable from './components/Datatable';
import { generateMockProducts, calculateReorderPoint } from './data/mockData';

function App() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleTimeString());

  // Initialize catalog
  useEffect(() => {
    setProducts(generateMockProducts());
  }, []);

  // Simulate real-time sales every 10 seconds to show dynamic movement (Requirements asked 30 min, we do 10s for demo)
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(prevProducts => {
        return prevProducts.map(p => {
          // Subtract 0 to 3 items to simulate random sales
          const randomSale = Math.floor(Math.random() * 4);
          const newStock = Math.max(0, p.currentStock - randomSale);
          return { ...p, currentStock: newStock };
        });
      });
      setLastUpdate(new Date().toLocaleTimeString());
    }, 10000); // 10 seconds demo

    return () => clearInterval(interval);
  }, []);

  // Compute total critical items for KPIs
  const criticalCount = products.filter(p => {
    return p.currentStock <= calculateReorderPoint(p.avgDailySales, p.leadTimeDays);
  }).length;

  return (
    <div className="app-container">
      <Sidebar />
      
      <main className="main-content">
        <div className="header">
          <div>
            <h1>Atención Requerida</h1>
            <p>Monitoreo inteligente de reabastecimiento — <span style={{color: 'var(--success)', fontWeight:'500'}}>Última act. {lastUpdate}</span></p>
          </div>
        </div>

        <KPICards criticalCount={criticalCount} totalStockValue={"$24M"} />

        <div className="dashboard-tools">
          <div className="filters-group">
            {['Todos', 'Antibióticos', 'Analgésicos', 'Biológicos', 'Cuidado Personal'].map(cat => (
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
            color:'white', border:'none', 
            padding:'0.5rem 1.5rem', 
            borderRadius:'20px', 
            cursor:'pointer', 
            fontWeight:'600'
          }}>
            Aprobar Orden a Bodega
          </button>
        </div>

        <Datatable products={products} activeCategory={activeCategory} />
      </main>
    </div>
  );
}

export default App;
