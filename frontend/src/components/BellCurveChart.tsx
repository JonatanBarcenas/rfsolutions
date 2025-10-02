import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { WeatherData } from '../types/weather';

interface BellCurveChartProps {
  data: WeatherData;
}

const BellCurveChart: React.FC<BellCurveChartProps> = ({ data }) => {
  // Generate bell curve data based on probabilities
  const generateBellCurveData = () => {
    const probabilities = [
      { name: 'Calor Extremo', value: data.prob_calor_extremo, color: '#FF3366' },
      { name: 'Frío Extremo', value: data.prob_frio_extremo, color: '#00D9FF' },
      { name: 'Lluvia', value: data.prob_lluvia, color: '#00F5A0' },
      { name: 'Nieve', value: data.prob_nieve, color: '#FFFFFF' },
      { name: 'Vientos Fuertes', value: data.prob_vientos_fuertes, color: '#FFB700' },
    ];

    // Create a bell curve distribution
    const points = [];
    for (let i = 0; i <= 100; i += 5) {
      const x = i / 100; // 0 to 1
      let y = 0;

      // Sum gaussian distributions for each probability
      probabilities.forEach(prob => {
        const mean = prob.value;
        const variance = 0.1; // Adjust for curve width
        const gaussian = Math.exp(-Math.pow(x - mean, 2) / (2 * variance)) / Math.sqrt(2 * Math.PI * variance);
        y += gaussian * prob.value * 10; // Scale up for visibility
      });

      points.push({
        x: i,
        probability: y,
        label: `${i}%`
      });
    }

    return points;
  };

  const chartData = generateBellCurveData();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass p-6"
    >
      <h3 className="text-xl font-bold text-primary mb-4">Distribución de Probabilidades Climáticas</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="label"
              stroke="#B8BCC8"
              fontSize={12}
              tick={{ fill: '#B8BCC8' }}
            />
            <YAxis
              stroke="#B8BCC8"
              fontSize={12}
              tick={{ fill: '#B8BCC8' }}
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
            <Area
              type="monotone"
              dataKey="probability"
              stroke="#00D9FF"
              fill="url(#bellCurveGradient)"
              strokeWidth={2}
            />
            <defs>
              <linearGradient id="bellCurveGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00D9FF" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-text-secondary mt-2 text-center">
        Curva de distribución de probabilidades climáticas basada en datos históricos
      </p>
    </motion.div>
  );
};

export default BellCurveChart;