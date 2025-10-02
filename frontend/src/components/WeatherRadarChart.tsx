import React from 'react';
import { motion } from 'framer-motion';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import type { WeatherData } from '../types/weather';

interface WeatherRadarChartProps {
  data: WeatherData;
}

const WeatherRadarChart: React.FC<WeatherRadarChartProps> = ({ data }) => {
  const radarData = [
    {
      subject: 'Temperatura',
      A: Math.abs(data.temperatura_media) / 50 * 100, // Normalize to 0-100
      B: 100,
      fullMark: 100,
    },
    {
      subject: 'Humedad',
      A: data.humedad_relativa_media,
      B: 100,
      fullMark: 100,
    },
    {
      subject: 'Viento',
      A: data.viento_velocidad_media / 20 * 100, // Normalize wind speed
      B: 100,
      fullMark: 100,
    },
    {
      subject: 'UV',
      A: data.indice_uv / 15 * 100, // UV index max ~15
      B: 100,
      fullMark: 100,
    },
    {
      subject: 'Prob. Lluvia',
      A: data.prob_lluvia * 100,
      B: 100,
      fullMark: 100,
    },
    {
      subject: 'Prob. Viento',
      A: data.prob_vientos_fuertes * 100,
      B: 100,
      fullMark: 100,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass p-6"
    >
      <h3 className="text-xl font-bold text-primary mb-4">Análisis Climático Radial</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.2)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: '#B8BCC8', fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: '#B8BCC8', fontSize: 10 }}
              tickCount={5}
            />
            <Radar
              name="Valor Actual"
              dataKey="A"
              stroke="#00D9FF"
              fill="#00D9FF"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Radar
              name="Máximo"
              dataKey="B"
              stroke="#FF006E"
              fill="transparent"
              strokeWidth={1}
              strokeDasharray="5 5"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: '#FFFFFF'
              }}
              labelStyle={{ color: '#FFFFFF' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center space-x-6 mt-4 text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
          <span className="text-text-secondary">Valor Actual</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-0.5 bg-secondary mr-2"></div>
          <span className="text-text-secondary">Referencia Máxima</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherRadarChart;