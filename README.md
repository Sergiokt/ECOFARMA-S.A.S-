# ECOFARMA S.A.S - Sistema de Gestión de Inventario y Analítica

Este repositorio contiene el prototipo funcional (MVP) desarrollado para el Diplomado, basado en la guía "Arquitectura de la Solución Taller 7" y los requerimientos del caso de estudio "EcoFarma S.A.S.".

## 🎯 Objetivo del Proyecto
Solucionar los problemas críticos de abastecimiento (exceso de stock y agotamiento de productos) en las sucursales de EcoFarma, mediante un sistema centralizado e inteligente. El aplicativo sustituye los procesos manuales por una consolidación analítica en tiempo real.

🔗 **[VER DEMO EN VIVO AQUÍ](https://Sergiokt.github.io/ECOFARMA-S.A.S-/)**

## 🚀 Características Principales (Prototipo To-Be)
- **Cálculo Matemático de Inventario:** Utiliza la regla de negocio para calcular dinámicamente el **Punto Mínimo** de reorden: `(Promedio de ventas diarias * Lead Time) + 10% Stock de Seguridad`.
- **Dashboard para Jefes de Tienda:** Interfaz que prioriza automáticamente los productos con alerta crítica ("Agotado" o "Reorden Urgente").
- **Simulación en Vivo (Live Demo):** El inventario decae aleatoriamente de manera automática (simulando compras físicas) y actualiza la tabla sin recargar la página.
- **Visualización de KPIs:** Indicadores clave de rendimiento (Nivel de Servicio, Valor de Mermas Estimadas) en tarjetas dinámicas.

## 🛠️ Stack Tecnológico
- Frontend: **React.js + Vite**
- Estilos: **Vanilla CSS** (Diseño Premium, variables y efectos Glassmorphism)
- Arquitectura: **Web Orientada a Analítica de Datos (SPA)**

## 🏃‍♂️ Cómo probar el proyecto localmente

1. Clona este repositorio:
   ```bash
   git clone https://github.com/Sergiokt/ECOFARMA-S.A.S-.git
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el servidor local:
   ```bash
   npm run dev
   ```
4. Abre `http://localhost:5173` en tu navegador.
