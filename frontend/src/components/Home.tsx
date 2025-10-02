import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Cloud, MapPin, TrendingUp, Zap, ArrowRight, Star } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Cloud className="w-8 h-8 text-primary" />,
      title: "Datos Climáticos Avanzados",
      description: "Accede a datos precisos del clima proporcionados por la NASA con predicciones probabilísticas."
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: "Mapa Interactivo",
      description: "Selecciona cualquier ubicación en el mundo con nuestro mapa interactivo intuitivo."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Análisis Estadístico",
      description: "Visualiza datos climáticos con gráficos avanzados y curvas de distribución."
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Recomendaciones IA",
      description: "Obtén recomendaciones inteligentes basadas en análisis de machine learning."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background-start via-background-mid to-background-end">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <span className="text-gradient">NASA Space Apps</span>
              <br />
              <span className="text-primary">Challenge</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Dashboard futurista de probabilidades climáticas impulsado por datos de la NASA
              y análisis inteligente con IA
            </motion.p>

            <motion.button
              onClick={() => navigate('/dashboard')}
              className="btn-primary text-lg px-8 py-4 flex items-center mx-auto group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Explorar Dashboard
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl"
          animate={{
            y: [0, -20, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-xl"
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Características Principales
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Tecnología de vanguardia para análisis climático preciso y recomendaciones inteligentes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-strong p-8 text-center group card-hover"
              >
                <motion.div
                  className="mb-4 flex justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center glass-strong p-12"
        >
          <Star className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para explorar el futuro del clima?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Únete a la revolución de los datos climáticos con tecnología NASA y IA avanzada
          </p>
          <motion.button
            onClick={() => navigate('/dashboard')}
            className="btn-primary text-lg px-8 py-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Comenzar Análisis Climático
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;