# NASA Space Apps Challenge - Weather Likelihood Dashboard

Un dashboard futurista y ultra-moderno para visualizar probabilidades climáticas usando datos de la NASA.

## 🚀 Características

- **Mapa Interactivo Mundial**: Selecciona ubicaciones con Leaflet, búsqueda y geolocalización
- **Dashboard de Probabilidades**: Visualización de datos climáticos con animaciones
- **Gráficos Avanzados**: Curva de campana y radar chart para análisis de datos
- **Recomendaciones IA**: Sugerencias inteligentes basadas en datos climáticos
- **Exportación**: CSV, JSON y PDF de reportes climáticos
- **Diseño Futurista**: Glassmorphism, gradientes y animaciones con Framer Motion
- **PWA**: Instalable como aplicación web progresiva
- **Responsive**: Optimizado para móvil y desktop

## 🛠️ Tecnologías

- **React 18** con TypeScript
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **Leaflet** para mapas interactivos
- **Recharts** para visualizaciones
- **React Query** para manejo de estado
- **Vite** como bundler

## 📦 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:5173](http://localhost:5173) en tu navegador

## 🔧 Configuración

Asegúrate de que el backend esté corriendo en `http://localhost:8000`. La API debe tener el endpoint `/clima` que acepta POST con:

```json
{
  "latitud": -19.7833,
  "longitud": -43.3597,
  "fecha": "2024-10-15"
}
```

## 🎨 Diseño

- **Tema Oscuro** por defecto con gradientes azul-púrpura
- **Glassmorphism** en cards y paneles
- **Animaciones Suaves** con microinteracciones
- **Paleta de Colores**:
  - Primary: #00D9FF (Cyan)
  - Secondary: #FF006E (Magenta)
  - Accent: #FFBE0B (Amarillo)
  - Success: #00F5A0
  - Danger: #FF3366

## 📱 PWA

La aplicación es una PWA instalable. Para desarrollo local, puedes probarla en modo standalone.

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── InteractiveWorldMap.tsx      # Mapa interactivo
│   ├── DateTimePicker.tsx           # Selector de fecha
│   ├── WeatherLikelihoodDashboard.tsx # Dashboard principal
│   ├── ProbabilityCard.tsx          # Cards de métricas
│   ├── BellCurveChart.tsx           # Gráfico de distribución
│   ├── WeatherRadarChart.tsx        # Gráfico radial
│   └── AIRecommendations.tsx        # Recomendaciones IA
├── types/
│   └── weather.ts                   # Tipos TypeScript
└── App.tsx                          # Componente principal
```

## 🚀 Despliegue

Para producción:

```bash
npm run build
npm run preview
```

La aplicación está optimizada para despliegue en Vercel, Netlify o cualquier plataforma que soporte SPAs.

## 🤝 Contribución

Este proyecto fue creado para el NASA Space Apps Challenge 2024. Siéntete libre de contribuir con mejoras o reportar issues.

## 📄 Licencia

MIT License - ver LICENSE para más detalles.