import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin, Trash2, Star, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

interface FavoriteLocation {
  id: string;
  name: string;
  lat: number;
  lon: number;
  timestamp: number;
  weatherData?: any; // Para almacenar datos climáticos recientes
}

interface FavoritesManagerProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
  currentLocation?: { lat: number; lon: number; name?: string };
  className?: string;
}

const FavoritesManager: React.FC<FavoritesManagerProps> = ({
  onLocationSelect,
  currentLocation,
  className = ""
}) => {
  const [favorites, setFavorites] = useState<FavoriteLocation[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  // Cargar favoritos del localStorage
  useEffect(() => {
    const saved = localStorage.getItem('weather-favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  // Guardar favoritos en localStorage
  const saveFavorites = (newFavorites: FavoriteLocation[]) => {
    localStorage.setItem('weather-favorites', JSON.stringify(newFavorites));
    setFavorites(newFavorites);
  };

  // Agregar ubicación actual a favoritos
  const addToFavorites = () => {
    if (!currentLocation) {
      toast.error('No hay ubicación seleccionada');
      return;
    }

    const name = currentLocation.name || `Ubicación ${favorites.length + 1}`;
    const newFavorite: FavoriteLocation = {
      id: Date.now().toString(),
      name,
      lat: currentLocation.lat,
      lon: currentLocation.lon,
      timestamp: Date.now(),
    };

    // Verificar si ya existe
    const exists = favorites.some(fav =>
      Math.abs(fav.lat - newFavorite.lat) < 0.001 &&
      Math.abs(fav.lon - newFavorite.lon) < 0.001
    );

    if (exists) {
      toast.error('Esta ubicación ya está en favoritos');
      return;
    }

    const updatedFavorites = [newFavorite, ...favorites];
    saveFavorites(updatedFavorites);
    toast.success('Ubicación agregada a favoritos');
    setIsAdding(false);
  };

  // Remover de favoritos
  const removeFromFavorites = (id: string) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== id);
    saveFavorites(updatedFavorites);
    toast.success('Ubicación removida de favoritos');
  };

  // Seleccionar ubicación favorita
  const selectFavorite = (favorite: FavoriteLocation) => {
    onLocationSelect(favorite.lat, favorite.lon, favorite.name);
    setIsOpen(false);
    toast.success(`Seleccionada: ${favorite.name}`);
  };

  // Formatear fecha relativa
  const formatRelativeTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours}h`;
    return `Hace ${days}d`;
  };

  return (
    <div className={`relative ${className}`}>
      {/* Botón principal */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 bg-glass backdrop-blur-md border border-white/10 rounded-2xl hover:bg-glass-hover transition-all duration-300 group"
      >
        <Heart
          className={`w-6 h-6 transition-colors duration-300 ${
            favorites.length > 0 ? 'text-red-400 fill-red-400' : 'text-text-muted group-hover:text-red-400'
          }`}
        />
        {favorites.length > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
          >
            {favorites.length}
          </motion.span>
        )}
      </motion.button>

      {/* Dropdown de favoritos */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-full right-0 mt-2 w-80 bg-glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass z-50"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-400" />
                  Ubicaciones Favoritas
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4 text-text-muted" />
                </button>
              </div>
            </div>

            {/* Lista de favoritos */}
            <div className="max-h-64 overflow-y-auto">
              {favorites.length === 0 ? (
                <div className="p-6 text-center">
                  <Heart className="w-12 h-12 text-text-muted mx-auto mb-3" />
                  <p className="text-text-muted text-sm">No tienes ubicaciones favoritas</p>
                  <p className="text-text-muted text-xs mt-1">Agrega ubicaciones para acceder rápidamente</p>
                </div>
              ) : (
                <div className="p-2">
                  {favorites.map((favorite, index) => (
                    <motion.div
                      key={favorite.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group p-3 hover:bg-white/5 rounded-xl transition-colors duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => selectFavorite(favorite)}
                          className="flex items-center space-x-3 flex-1 text-left"
                        >
                          <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-white font-medium truncate">{favorite.name}</div>
                            <div className="text-text-muted text-xs flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {formatRelativeTime(favorite.timestamp)}
                            </div>
                          </div>
                        </button>
                        <button
                          onClick={() => removeFromFavorites(favorite.id)}
                          className="p-1 text-text-muted hover:text-red-400 hover:bg-red-400/10 rounded-full transition-colors duration-200 opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer con botón para agregar */}
            {currentLocation && (
              <div className="p-4 border-t border-white/10">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={addToFavorites}
                  disabled={isAdding}
                  className="w-full py-2 px-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-xl hover:shadow-neon-blue transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAdding ? (
                    <div className="flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Agregando...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Heart className="w-4 h-4 mr-2" />
                      Agregar Ubicación Actual
                    </div>
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay para cerrar */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default FavoritesManager;