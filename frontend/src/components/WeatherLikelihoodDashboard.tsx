import React from 'react';
import { motion } from 'framer-motion';
import ProbabilityCard from './ProbabilityCard';
import type { WeatherData } from '../types/weather';
import {
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Snowflake,
  Eye,
  Smile,
  TrendingUp,
  AlertTriangle,
  Zap,
  Cloud
} from 'lucide-react';

interface WeatherLikelihoodDashboardProps {
  data: WeatherData | null;
  isLoading: boolean;
}

const WeatherLikelihoodDashboard: React.FC<WeatherLikelihoodDashboardProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-8 rounded-2xl"
      >
        <div className="animate-pulse">
          <div className="h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-32 bg-gradient-to-br from-white/10 to-white/5 rounded-xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-24 bg-white/10 rounded-lg"></div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  if (!data) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-12 text-center rounded-2xl"
      >
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
          <TrendingUp className="w-12 h-12 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-primary mb-4">Datos Climáticos Interactivos</h3>
        <p className="text-text-secondary text-lg max-w-md mx-auto">
          Selecciona una ubicación en el mapa y una fecha para explorar análisis climáticos avanzados con datos de la NASA
        </p>
      </motion.div>
    );
  }

  // Métricas principales destacadas
  const mainMetrics = [
    {
      title: 'Temperatura Actual',
      value: `${data.temperatura_media}°C`,
      subtitle: `${data.temperatura_minima}° - ${data.temperatura_maxima}°`,
      icon: Thermometer,
      gradient: 'from-orange-400 to-red-500',
      trend: 'stable'
    },
    {
      title: 'Sensación Climática',
      value: data.sensacion_climatica,
      subtitle: 'Condición general',
      icon: Smile,
      gradient: 'from-purple-400 to-pink-500',
      trend: 'good'
    },
    {
      title: 'Prob. Mayor Riesgo',
      value: `${Math.max(data.prob_calor_extremo, data.prob_frio_extremo, data.prob_lluvia, data.prob_vientos_fuertes).toFixed(1)}%`,
      subtitle: 'Evento extremo',
      icon: AlertTriangle,
      gradient: 'from-yellow-400 to-orange-500',
      trend: 'warning'
    },
    {
      title: 'Calidad del Aire',
      value: data.calidad_aire,
      subtitle: `${data.concentracion_polvo} µg/m³ polvo`,
      icon: Eye,
      gradient: data.calidad_aire === 'Buena' ? 'from-green-400 to-emerald-500' : 'from-yellow-400 to-red-500',
      trend: data.calidad_aire === 'Buena' ? 'good' : 'warning'
    }
  ];

  // Cards de probabilidades
  const probabilityCards = [
    {
      title: 'Calor Extremo',
      value: data.prob_calor_extremo,
      icon: Sun,
      color: '#FF3366',
      isProbability: true,
      description: '>35°C'
    },
    {
      title: 'Frío Extremo',
      value: data.prob_frio_extremo,
      icon: Snowflake,
      color: '#00D9FF',
      isProbability: true,
      description: '<0°C'
    },
    {
      title: 'Lluvia',
      value: data.prob_lluvia,
      icon: Droplets,
      color: '#00F5A0',
      isProbability: true,
      description: 'Precipitación'
    },
    {
      title: 'Vientos Fuertes',
      value: data.prob_vientos_fuertes,
      icon: Wind,
      color: '#FFB700',
      isProbability: true,
      description: '>40 km/h'
    }
  ];

  // Cards de condiciones ambientales
  const conditionCards = [
    {
      title: 'Humedad Relativa',
      value: data.humedad_relativa_media,
      unit: '%',
      icon: Droplets,
      color: '#00D9FF',
      description: 'Humedad ambiental'
    },
    {
      title: 'Índice UV',
      value: data.indice_uv,
      icon: Sun,
      color: '#FFBE0B',
      description: 'Radiación ultravioleta'
    },
    {
      title: 'Viento Medio',
      value: data.viento_velocidad_media,
      unit: 'm/s',
      icon: Wind,
      color: '#A855F7',
      description: 'Velocidad del viento'
    },
    {
      title: 'Nubosidad',
      value: data.cobertura_nubosa,
      unit: '%',
      icon: Cloud,
      color: '#6B7280',
      description: 'Cobertura de nubes'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 w-full"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-center relative"
      >
        <motion.div
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-3xl blur-3xl"
        />
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-primary mb-2 relative z-10"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          Análisis Climático Avanzado
        </motion.h2>
        <motion.p
          className="text-text-secondary text-lg relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Datos probabilísticos y condiciones ambientales en tiempo real
        </motion.p>
      </motion.div>

      {/* Métricas principales destacadas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {mainMetrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              delay: index * 0.15 + 0.3,
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            whileHover={{
              scale: 1.08,
              y: -8,
              rotateY: 5,
              transition: { type: "spring", stiffness: 300, damping: 25 }
            }}
            whileTap={{ scale: 0.95 }}
            className="glass p-6 rounded-2xl relative overflow-hidden group cursor-pointer hover:shadow-neon-blue transition-all duration-500"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-10 group-hover:opacity-25 transition-all duration-500`}></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <metric.icon className={`w-8 h-8 text-${metric.gradient.split('-')[1]}-400`} />
                <div className={`w-3 h-3 rounded-full ${
                  metric.trend === 'good' ? 'bg-green-400' :
                  metric.trend === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                }`}></div>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-white">{metric.title}</h3>
                <p className="text-2xl font-bold text-white">{metric.value}</p>
                <p className="text-sm text-text-secondary">{metric.subtitle}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Sección de Probabilidades */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 100, damping: 20 }}
        className="glass p-8 rounded-2xl hover:shadow-glass-hover transition-all duration-500"
      >
        <motion.div
          className="flex items-center mb-6"
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Zap className="w-6 h-6 text-primary mr-3" />
          </motion.div>
          <h3 className="text-2xl font-bold text-primary">Probabilidades de Eventos</h3>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {probabilityCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: index * 0.1 + 0.5,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="transform-gpu"
            >
              <ProbabilityCard {...card} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sección de Condiciones Ambientales */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 100, damping: 20 }}
        className="glass p-8 rounded-2xl hover:shadow-glass-hover transition-all duration-500"
      >
        <motion.div
          className="flex items-center mb-6"
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Eye className="w-6 h-6 text-primary mr-3" />
          </motion.div>
          <h3 className="text-2xl font-bold text-primary">Condiciones Ambientales</h3>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {conditionCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: index * 0.1 + 0.7,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              whileHover={{
                scale: 1.05,
                y: -2,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="transform-gpu"
            >
              <ProbabilityCard {...card} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WeatherLikelihoodDashboard;