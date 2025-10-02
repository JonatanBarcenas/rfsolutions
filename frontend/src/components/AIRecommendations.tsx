import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Shirt, Sun, Umbrella, Wind } from 'lucide-react';

interface AIRecommendationsProps {
  recommendations: string;
}

const AIRecommendations: React.FC<AIRecommendationsProps> = ({ recommendations }) => {
  // Parse recommendations to extract key points and icons
  const parseRecommendations = (text: string) => {
    const suggestions = [];
    if (text.toLowerCase().includes('ropa')) suggestions.push({ icon: Shirt, text: 'Ropa adecuada' });
    if (text.toLowerCase().includes('protector') || text.toLowerCase().includes('solar')) suggestions.push({ icon: Sun, text: 'Protector solar' });
    if (text.toLowerCase().includes('paraguas') || text.toLowerCase().includes('lluvia')) suggestions.push({ icon: Umbrella, text: 'Paraguas' });
    if (text.toLowerCase().includes('abrigo') || text.toLowerCase().includes('viento')) suggestions.push({ icon: Wind, text: 'Abrigo' });
    return suggestions;
  };

  const suggestions = parseRecommendations(recommendations);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6"
    >
      <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
        <Brain className="w-6 h-6 mr-2" />
        Recomendaciones IA
      </h3>

      <div className="mb-4">
        <p className="text-text-primary leading-relaxed">{recommendations}</p>
      </div>

      {suggestions.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {suggestions.map((suggestion, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex items-center p-2 bg-white/5 rounded-lg"
            >
              <suggestion.icon className="w-5 h-5 mr-2 text-accent" />
              <span className="text-sm text-text-primary">{suggestion.text}</span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default AIRecommendations;