import dashboardData from './dashboardData.json';

export const CATEGORIES = [
  'Antibióticos',
  'Analgésicos',
  'Biológicos',
  'Cuidado Personal',
  'Vitaminas',
  'Suplementos',
  'Shampoos',
  'Higiene Oral',
  'Aseo Personal',
  'Insumos Médicos',
  'Bebés',
  'Diabetes',
  'Gastrointestinales',
  'Cardiovasculares',
  'Respiratorios',
  'Antiinflamatorios',
  'Antihistamínicos'
];

export const mockRevenueHistory = dashboardData.revenueHistory;
export const mockSalesByCategory = dashboardData.salesByCategory;
export const mockStores = dashboardData.stores;
export const storeHistories = dashboardData.storeHistories;
export const globalKpis = dashboardData.kpis;

export const generateMockProducts = () => {
  return dashboardData.products;
};

export const calculateReorderPoint = (avgSales, leadTime) => {
  const basePoint = avgSales * leadTime;
  const safetyStock = Math.ceil(basePoint * 0.1);
  return basePoint + safetyStock;
};
