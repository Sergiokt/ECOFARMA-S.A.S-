// Simulated Database / Catalog for EcoFarma S.A.S.

const CATEGORIES = [
  'Antibióticos',
  'Analgésicos',
  'Biológicos',
  'Cuidado Personal'
];

// Helper to generate dynamic random data
export const generateMockProducts = () => {
  return [
    {
      id: "P001",
      name: "Amoxicilina 500mg",
      category: "Antibióticos",
      avgDailySales: 15,
      leadTimeDays: 3,
      currentStock: 12, // Critical: less than (15*3 = 45 + 10%)
      price: 2500,
    },
    {
      id: "P002",
      name: "Paracetamol 1g",
      category: "Analgésicos",
      avgDailySales: 40,
      leadTimeDays: 2,
      currentStock: 95, // Normal, close to reorder
      price: 1200,
    },
    {
      id: "P003",
      name: "Vacuna Influenza",
      category: "Biológicos",
      avgDailySales: 5,
      leadTimeDays: 5,
      currentStock: 2, // Critical
      price: 45000,
    },
    {
      id: "P004",
      name: "Shampoo Anticaspa",
      category: "Cuidado Personal",
      avgDailySales: 8,
      leadTimeDays: 7,
      currentStock: 40, // Needs reorder soon
      price: 18500,
    },
    {
      id: "P005",
      name: "Ibuprofeno 400mg",
      category: "Analgésicos",
      avgDailySales: 35,
      leadTimeDays: 4,
      currentStock: 160, // OK
      price: 3000,
    },
    {
      id: "P006",
      name: "Azitromicina 250mg",
      category: "Antibióticos",
      avgDailySales: 10,
      leadTimeDays: 5,
      currentStock: 15, // Critical
      price: 15000,
    },
    {
      id: "P007",
      name: "Crema Hidratante",
      category: "Cuidado Personal",
      avgDailySales: 12,
      leadTimeDays: 6,
      currentStock: 10, // Critical
      price: 22000,
    },
  ];
};

export const calculateReorderPoint = (avgSales, leadTime) => {
  // Fórmula definida en los requerimientos del Caso (Taller 2)
  // (promedio ventas diarias) * (tiempo de reposición) + 10% stock de seguridad
  const basePoint = avgSales * leadTime;
  const safetyStock = Math.ceil(basePoint * 0.1);
  return basePoint + safetyStock;
};
