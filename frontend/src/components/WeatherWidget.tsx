import React from 'react';
import { motion } from 'framer-motion';
import {
  Droplets,
  Wind,
  Eye,
  Sun,
  Cloud,
  CloudRain,
  Snowflake,
  Zap
} from 'lucide-react';
import type { WeatherData } from '../types/weather';

interface WeatherWidgetProps {
  data: WeatherData | null;
  locationName?: string;
  isLoading?: boolean;
  compact?: boolean;
  className?: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  data,
  locationName,
  isLoading = false,
  compact = false,
  className = ""
}) => {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`glass p-4 rounded-2xl ${className}`}
      >
        <div className="animate-pulse">
          <div className="h-4 bg-white/20 rounded mb-2"></div>
          <div className="h-8 bg-white/20 rounded mb-3"></div>
          <div className="flex justify-between">
            <div className="h-6 bg-white/20 rounded w-16"></div>
            <div className="h-6 bg-white/20 rounded w-16"></div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (!data) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`glass p-4 rounded-2xl text-center ${className}`}
      >
        <Cloud className="w-8 h-8 text-text-muted mx-auto mb-2" />
        <p className="text-text-muted text-sm">Selecciona una ubicación</p>
      </motion.div>
    );
  }

  // Determinar el icono del clima basado en las probabilidades
  const getWeatherIcon = () => {
    const { prob_lluvia, prob_nieve, prob_vientos_fuertes } = data;

    if (prob_nieve > 50) return <Snowflake className="w-6 h-6 text-blue-300" />;
    if (prob_lluvia > 50) return <CloudRain className="w-6 h-6 text-blue-400" />;
    if (prob_vientos_fuertes > 50) return <Wind className="w-6 h-6 text-gray-300" />;
    return <Sun className="w-6 h-6 text-yellow-400" />;
  };

  // Determinar el color de la temperatura
  const getTempColor = (temp: number) => {
    if (temp < 0) return 'text-blue-300';
    if (temp < 15) return 'text-blue-200';
    if (temp < 25) return 'text-green-300';
    if (temp < 30) return 'text-yellow-300';
    return 'text-red-300';
  };

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`glass p-3 rounded-xl ${className}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {getWeatherIcon()}
            <div>
              <div className={`text-lg font-bold ${getTempColor(data.temperatura_media)}`}>
                {data.temperatura_media}°C
              </div>
              {locationName && (
                <div className="text-xs text-text-muted truncate max-w-24">
                  {locationName}
                </div>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-text-muted">
              {data.sensacion_climatica}
            </div>
            <div className="flex items-center text-xs text-text-muted">
              <Droplets className="w-3 h-3 mr-1" />
              {data.humedad_relativa_media}%
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass p-6 rounded-2xl ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {locationName || 'Clima Actual'}
          </h3>
          <p className="text-text-muted text-sm">{data.sensacion_climatica}</p>
        </div>
        {getWeatherIcon()}
      </div>

      {/* Temperatura principal */}
      <div className="mb-4">
        <div className={`text-4xl font-bold ${getTempColor(data.temperatura_media)}`}>
          {data.temperatura_media}°C
        </div>
        <div className="text-text-muted text-sm">
          Mín: {data.temperatura_minima}° • Máx: {data.temperatura_maxima}°
        </div>
      </div>

      {/* Métricas rápidas */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center space-x-2">
          <Droplets className="w-4 h-4 text-blue-400" />
          <div>
            <div className="text-white text-sm font-medium">
              {data.humedad_relativa_media}%
            </div>
            <div className="text-text-muted text-xs">Humedad</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Wind className="w-4 h-4 text-gray-300" />
          <div>
            <div className="text-white text-sm font-medium">
              {data.prob_vientos_fuertes > 50 ? 'Fuertes' : 'Normales'}
            </div>
            <div className="text-text-muted text-xs">Vientos</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Eye className="w-4 h-4 text-purple-400" />
          <div>
            <div className="text-white text-sm font-medium">
              {data.calidad_aire}
            </div>
            <div className="text-text-muted text-xs">Aire</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          <div>
            <div className="text-white text-sm font-medium">
              {data.indice_uv}
            </div>
            <div className="text-text-muted text-xs">UV</div>
          </div>
        </div>
      </div>

      {/* Alertas rápidas */}
      {(data.prob_calor_extremo > 30 || data.prob_frio_extremo > 30 || data.prob_lluvia > 50) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-warning/20 border border-warning/30 rounded-xl"
        >
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-warning" />
            <span className="text-warning text-sm font-medium">
              {data.prob_calor_extremo > 30 && 'Alerta de calor extremo'}
              {data.prob_frio_extremo > 30 && 'Alerta de frío extremo'}
              {data.prob_lluvia > 50 && 'Posible precipitación'}
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WeatherWidget;