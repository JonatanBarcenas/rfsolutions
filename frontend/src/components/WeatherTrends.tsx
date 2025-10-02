import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Thermometer,
  Droplets,
  Wind,
  Eye
} from 'lucide-react';
import type { WeatherData } from '../types/weather';

interface WeatherTrendsProps {
  currentData: WeatherData | null;
  className?: string;
}

const WeatherTrends: React.FC<WeatherTrendsProps> = ({ currentData, className = "" }) => {
  const [selectedMetric, setSelectedMetric] = useState<'temperature' | 'humidity' | 'windSpeed' | 'uv'>('temperature');
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

  // Generar datos simulados basados en los datos actuales
  const trendData = useMemo(() => {
    if (!currentData) return [];

    const baseTemp = currentData.temperatura_media;
    const baseHumidity = currentData.humedad_relativa_media;
    const baseUV = currentData.indice_uv;

    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const data = [];

    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      // Simular variaciones realistas
      const tempVariation = (Math.random() - 0.5) * 10; // ±5°C
      const humidityVariation = (Math.random() - 0.5) * 20; // ±10%
      const uvVariation = Math.max(0, Math.random() * 4); // 0-4
      const windVariation = Math.random() * 20; // 0-20 km/h

      data.push({
        date: date.toISOString().split('T')[0],
        displayDate: date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' }),
        temperature: Math.round((baseTemp + tempVariation) * 10) / 10,
        humidity: Math.max(0, Math.min(100, Math.round(baseHumidity + humidityVariation))),
        uv: Math.round((baseUV + uvVariation) * 10) / 10,
        windSpeed: Math.round(windVariation * 10) / 10,
        precipitation: Math.random() > 0.7 ? Math.random() * 10 : 0 // 30% chance of rain
      });
    }

    return data;
  }, [currentData, timeRange]);

  const metrics = [
    {
      key: 'temperature' as const,
      label: 'Temperatura',
      icon: <Thermometer className="w-4 h-4" />,
      color: '#FF6B6B',
      unit: '°C',
      current: currentData?.temperatura_media
    },
    {
      key: 'humidity' as const,
      label: 'Humedad',
      icon: <Droplets className="w-4 h-4" />,
      color: '#4ECDC4',
      unit: '%',
      current: currentData?.humedad_relativa_media
    },
    {
      key: 'uv' as const,
      label: 'Índice UV',
      icon: <Eye className="w-4 h-4" />,
      color: '#FFE66D',
      unit: '',
      current: currentData?.indice_uv
    },
    {
      key: 'windSpeed' as const,
      label: 'Velocidad del Viento',
      icon: <Wind className="w-4 h-4" />,
      color: '#A8E6CF',
      unit: 'km/h',
      current: null // No tenemos dato actual del viento
    }
  ];

  const selectedMetricData = metrics.find(m => m.key === selectedMetric)!;

  const getTrend = () => {
    if (trendData.length < 2) return { direction: 'stable', percentage: 0 };

    const first = trendData[0][selectedMetric];
    const last = trendData[trendData.length - 1][selectedMetric];
    const change = ((last - first) / first) * 100;

    return {
      direction: change > 1 ? 'up' : change < -1 ? 'down' : 'stable',
      percentage: Math.abs(change)
    };
  };

  const trend = getTrend();

  if (!currentData) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`glass p-8 rounded-2xl text-center ${className}`}
      >
        <TrendingUp className="w-12 h-12 text-text-muted mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Tendencias Climáticas</h3>
        <p className="text-text-muted">Selecciona una ubicación para ver las tendencias</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass p-6 rounded-2xl ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-primary" />
            Tendencias Climáticas
          </h3>
          <p className="text-text-muted">Análisis histórico y pronósticos</p>
        </div>

        {/* Controles */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
          {/* Selector de rango temporal */}
          <div className="flex bg-white/10 rounded-xl p-1">
            {[
              { key: '7d' as const, label: '7 días' },
              { key: '30d' as const, label: '30 días' },
              { key: '90d' as const, label: '90 días' }
            ].map((range) => (
              <button
                key={range.key}
                onClick={() => setTimeRange(range.key)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                  timeRange === range.key
                    ? 'bg-primary text-white shadow-lg'
                    : 'text-text-muted hover:text-white hover:bg-white/10'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selector de métricas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {metrics.map((metric) => (
          <motion.button
            key={metric.key}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedMetric(metric.key)}
            className={`p-3 rounded-xl border transition-all duration-200 ${
              selectedMetric === metric.key
                ? 'border-primary bg-primary/20 shadow-lg shadow-primary/20'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center space-x-2 mb-2">
              <div
                className="p-1 rounded-lg"
                style={{ backgroundColor: `${metric.color}20`, color: metric.color }}
              >
                {metric.icon}
              </div>
              <span className="text-white font-medium text-sm">{metric.label}</span>
            </div>
            <div className="text-left">
              <div className="text-lg font-bold text-white">
                {metric.current || trendData[trendData.length - 1]?.[metric.key] || 0}
                {metric.unit}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Gráfico principal */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div
              className="p-2 rounded-lg"
              style={{ backgroundColor: `${selectedMetricData.color}20`, color: selectedMetricData.color }}
            >
              {selectedMetricData.icon}
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">
                {selectedMetricData.label}
              </h4>
              <div className="flex items-center space-x-2 text-sm">
                {trend.direction === 'up' && <TrendingUp className="w-4 h-4 text-red-400" />}
                {trend.direction === 'down' && <TrendingDown className="w-4 h-4 text-green-400" />}
                <span className={`${
                  trend.direction === 'up' ? 'text-red-400' :
                  trend.direction === 'down' ? 'text-green-400' : 'text-text-muted'
                }`}>
                  {trend.direction === 'up' ? '+' : trend.direction === 'down' ? '-' : ''}
                  {trend.percentage.toFixed(1)}% en {timeRange === '7d' ? '7 días' : timeRange === '30d' ? '30 días' : '90 días'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id={`gradient-${selectedMetric}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={selectedMetricData.color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={selectedMetricData.color} stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="displayDate"
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <YAxis
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: 'white'
                }}
                labelStyle={{ color: 'white' }}
              />
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke={selectedMetricData.color}
                strokeWidth={2}
                fill={`url(#gradient-${selectedMetric})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráfico de precipitación (solo si hay datos) */}
      {trendData.some(d => d.precipitation > 0) && (
        <div>
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Droplets className="w-5 h-5 mr-2 text-blue-400" />
            Precipitación
          </h4>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="displayDate"
                  stroke="rgba(255,255,255,0.6)"
                  fontSize={12}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.6)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: 'white'
                  }}
                  labelStyle={{ color: 'white' }}
                />
                <Bar
                  dataKey="precipitation"
                  fill="#4ECDC4"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default WeatherTrends;