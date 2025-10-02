import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface ProbabilityCardProps {
  title: string;
  value: number | string;
  unit?: string;
  icon: LucideIcon;
  color: string;
  description?: string;
  isProbability?: boolean;
}

const ProbabilityCard: React.FC<ProbabilityCardProps> = ({
  title,
  value,
  unit,
  icon: Icon,
  color,
  description,
  isProbability = false
}) => {
  const displayValue = isProbability && typeof value === 'number' ? `${(value * 100).toFixed(1)}%` : `${value}${unit || ''}`;

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="glass p-4 cursor-pointer"
      style={{ borderColor: color, borderWidth: '1px' }}
    >
      <div className="flex items-center justify-between mb-2">
        <Icon className={`w-8 h-8`} style={{ color }} />
        <span className="text-2xl font-bold" style={{ color }}>{displayValue}</span>
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-1">{title}</h3>
      {description && <p className="text-sm text-text-secondary">{description}</p>}
    </motion.div>
  );
};

export default ProbabilityCard;