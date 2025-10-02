import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Zap,
  Thermometer,
  CloudRain,
  Wind,
  Snowflake,
  Sun,
  Eye,
  X,
  Droplets
} from 'lucide-react';
import type { WeatherData } from '../types/weather';

interface WeatherAlert {
  id: string;
  type: 'extreme-heat' | 'extreme-cold' | 'heavy-rain' | 'strong-winds' | 'snow' | 'uv-high' | 'air-quality' | 'humidity';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  probability?: number;
  value?: string | number;
}

interface WeatherAlertsProps {
  data: WeatherData | null;
  onDismiss?: (alertId: string) => void;
  dismissedAlerts?: string[];
  className?: string;
}

const WeatherAlerts: React.FC<WeatherAlertsProps> = ({
  data,
  onDismiss,
  dismissedAlerts = [],
  className = ""
}) => {
  if (!data) return null;

  // Generar alertas basadas en los datos
  const generateAlerts = (): WeatherAlert[] => {
    const alerts: WeatherAlert[] = [];

    // Alerta de calor extremo
    if (data.prob_calor_extremo > 60) {
      alerts.push({
        id: 'extreme-heat',
        type: 'extreme-heat',
        severity: data.prob_calor_extremo > 80 ? 'critical' : 'high',
        title: 'Alerta de Calor Extremo',
        message: `Probabilidad del ${data.prob_calor_extremo.toFixed(1)}% de temperaturas peligrosamente altas.`,
        icon: <Thermometer className="w-5 h-5" />,
        color: 'text-red-400',
        bgColor: 'bg-red-500/20 border-red-500/30',
        probability: data.prob_calor_extremo
      });
    } else if (data.prob_calor_extremo > 30) {
      alerts.push({
        id: 'extreme-heat',
        type: 'extreme-heat',
        severity: 'medium',
        title: 'Calor Elevado',
        message: `Probabilidad del ${data.prob_calor_extremo.toFixed(1)}% de temperaturas altas.`,
        icon: <Sun className="w-5 h-5" />,
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/20 border-orange-500/30',
        probability: data.prob_calor_extremo
      });
    }

    // Alerta de frío extremo
    if (data.prob_frio_extremo > 60) {
      alerts.push({
        id: 'extreme-cold',
        type: 'extreme-cold',
        severity: data.prob_frio_extremo > 80 ? 'critical' : 'high',
        title: 'Alerta de Frío Extremo',
        message: `Probabilidad del ${data.prob_frio_extremo.toFixed(1)}% de temperaturas peligrosamente bajas.`,
        icon: <Snowflake className="w-5 h-5" />,
        color: 'text-blue-400',
        bgColor: 'bg-blue-500/20 border-blue-500/30',
        probability: data.prob_frio_extremo
      });
    } else if (data.prob_frio_extremo > 30) {
      alerts.push({
        id: 'extreme-cold',
        type: 'extreme-cold',
        severity: 'medium',
        title: 'Frío Elevado',
        message: `Probabilidad del ${data.prob_frio_extremo.toFixed(1)}% de temperaturas bajas.`,
        icon: <Snowflake className="w-5 h-5" />,
        color: 'text-blue-300',
        bgColor: 'bg-blue-500/15 border-blue-500/25',
        probability: data.prob_frio_extremo
      });
    }

    // Alerta de lluvia
    if (data.prob_lluvia > 70) {
      alerts.push({
        id: 'heavy-rain',
        type: 'heavy-rain',
        severity: 'high',
        title: 'Lluvia Intensa',
        message: `Probabilidad del ${data.prob_lluvia.toFixed(1)}% de precipitaciones fuertes.`,
        icon: <CloudRain className="w-5 h-5" />,
        color: 'text-blue-400',
        bgColor: 'bg-blue-500/20 border-blue-500/30',
        probability: data.prob_lluvia
      });
    } else if (data.prob_lluvia > 40) {
      alerts.push({
        id: 'heavy-rain',
        type: 'heavy-rain',
        severity: 'medium',
        title: 'Posible Lluvia',
        message: `Probabilidad del ${data.prob_lluvia.toFixed(1)}% de precipitaciones.`,
        icon: <CloudRain className="w-5 h-5" />,
        color: 'text-blue-300',
        bgColor: 'bg-blue-500/15 border-blue-500/25',
        probability: data.prob_lluvia
      });
    }

    // Alerta de vientos fuertes
    if (data.prob_vientos_fuertes > 60) {
      alerts.push({
        id: 'strong-winds',
        type: 'strong-winds',
        severity: 'high',
        title: 'Vientos Fuertes',
        message: `Probabilidad del ${data.prob_vientos_fuertes.toFixed(1)}% de vientos intensos.`,
        icon: <Wind className="w-5 h-5" />,
        color: 'text-gray-400',
        bgColor: 'bg-gray-500/20 border-gray-500/30',
        probability: data.prob_vientos_fuertes
      });
    }

    // Alerta de nieve
    if (data.prob_nieve > 50) {
      alerts.push({
        id: 'snow',
        type: 'snow',
        severity: 'medium',
        title: 'Posible Nieve',
        message: `Probabilidad del ${data.prob_nieve.toFixed(1)}% de nevadas.`,
        icon: <Snowflake className="w-5 h-5" />,
        color: 'text-blue-200',
        bgColor: 'bg-blue-500/15 border-blue-500/25',
        probability: data.prob_nieve
      });
    }

    // Alerta de UV alto
    if (data.indice_uv >= 8) {
      alerts.push({
        id: 'uv-high',
        type: 'uv-high',
        severity: 'high',
        title: 'Radiación UV Alta',
        message: `Índice UV de ${data.indice_uv}. Protege tu piel del sol.`,
        icon: <Sun className="w-5 h-5" />,
        color: 'text-yellow-400',
        bgColor: 'bg-yellow-500/20 border-yellow-500/30',
        value: data.indice_uv
      });
    } else if (data.indice_uv >= 6) {
      alerts.push({
        id: 'uv-high',
        type: 'uv-high',
        severity: 'medium',
        title: 'Radiación UV Moderada',
        message: `Índice UV de ${data.indice_uv}. Usa protección solar.`,
        icon: <Sun className="w-5 h-5" />,
        color: 'text-yellow-300',
        bgColor: 'bg-yellow-500/15 border-yellow-500/25',
        value: data.indice_uv
      });
    }

    // Alerta de calidad del aire
    if (data.calidad_aire === 'Mala' || data.calidad_aire === 'Muy Mala') {
      alerts.push({
        id: 'air-quality',
        type: 'air-quality',
        severity: data.calidad_aire === 'Muy Mala' ? 'high' : 'medium',
        title: 'Calidad del Aire Deficiente',
        message: `Calidad del aire: ${data.calidad_aire}. Limita actividades al aire libre.`,
        icon: <Eye className="w-5 h-5" />,
        color: 'text-purple-400',
        bgColor: 'bg-purple-500/20 border-purple-500/30',
        value: data.calidad_aire
      });
    }

    // Alerta de humedad extrema
    if (data.humedad_relativa_media > 80) {
      alerts.push({
        id: 'humidity',
        type: 'humidity',
        severity: 'medium',
        title: 'Humedad Muy Alta',
        message: `Humedad del ${data.humedad_relativa_media}%. Puede sentirse incómodo.`,
        icon: <Droplets className="w-5 h-5" />,
        color: 'text-cyan-400',
        bgColor: 'bg-cyan-500/20 border-cyan-500/30',
        value: `${data.humedad_relativa_media}%`
      });
    }

    return alerts.filter(alert => !dismissedAlerts.includes(alert.id));
  };

  const alerts = generateAlerts();

  if (alerts.length === 0) return null;

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'high':
        return <Zap className="w-4 h-4 text-orange-500" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {alerts.map((alert, index) => (
        <motion.div
          key={alert.id}
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className={`p-4 rounded-2xl border backdrop-blur-md ${alert.bgColor} relative overflow-hidden`}
        >
          {/* Efecto de fondo sutil */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />

          <div className="relative flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <div className={`p-2 rounded-xl bg-white/10 ${alert.color}`}>
                {alert.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  {getSeverityIcon(alert.severity)}
                  <h4 className="text-white font-semibold text-sm">{alert.title}</h4>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {alert.message}
                </p>
                {alert.probability && (
                  <div className="mt-2 flex items-center space-x-2">
                    <div className="flex-1 bg-white/20 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${alert.probability}%` }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className={`h-full rounded-full ${
                          alert.severity === 'critical' ? 'bg-red-500' :
                          alert.severity === 'high' ? 'bg-orange-500' :
                          alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                        }`}
                      />
                    </div>
                    <span className="text-xs text-text-muted font-medium">
                      {alert.probability.toFixed(0)}%
                    </span>
                  </div>
                )}
              </div>
            </div>

            {onDismiss && (
              <button
                onClick={() => onDismiss(alert.id)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors duration-200 ml-2 flex-shrink-0"
              >
                <X className="w-4 h-4 text-text-muted" />
              </button>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default WeatherAlerts;