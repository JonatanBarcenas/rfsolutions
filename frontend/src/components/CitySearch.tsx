import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Loader2 } from 'lucide-react';

interface CitySearchProps {
  onLocationSelect: (lat: number, lon: number, cityName: string) => void;
  placeholder?: string;
  className?: string;
}

interface CityResult {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
  displayName: string;
}

const CitySearch: React.FC<CitySearchProps> = ({
  onLocationSelect,
  placeholder = "Buscar ciudad...",
  className = ""
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Función para buscar ciudades usando Nominatim (OpenStreetMap)
  const searchCities = async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5&addressdetails=1&extratags=1`
      );

      if (!response.ok) {
        throw new Error('Error en la búsqueda');
      }

      const data = await response.json();

      const formattedResults: CityResult[] = data.map((item: any) => ({
        name: item.display_name.split(',')[0],
        country: item.address?.country || '',
        state: item.address?.state || '',
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
        displayName: item.display_name
      }));

      setResults(formattedResults);
      setSelectedIndex(-1);
    } catch (error) {
      console.error('Error searching cities:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query) {
        searchCities(query);
      } else {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => prev < results.length - 1 ? prev + 1 : 0);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : results.length - 1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelect(results[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const handleSelect = (city: CityResult) => {
    onLocationSelect(city.lat, city.lon, city.name);
    setQuery(city.name);
    setIsOpen(false);
    setResults([]);
    setSelectedIndex(-1);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Input Field */}
      <div className="relative">
        <motion.div
          className="relative"
          whileFocus={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="w-full px-4 py-3 pl-12 pr-12 bg-glass backdrop-blur-md border border-white/10 rounded-2xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />

          {/* Loading indicator */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute right-4 top-1/2 transform -translate-y-1/2"
              >
                <Loader2 className="w-5 h-5 text-primary animate-spin" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clear button */}
          <AnimatePresence>
            {query && !isLoading && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors duration-200"
              >
                <X className="w-4 h-4 text-text-muted" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Results Dropdown */}
      <AnimatePresence>
        {isOpen && (results.length > 0 || isLoading) && (
          <motion.div
            ref={resultsRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-full left-0 right-0 mt-2 bg-glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass overflow-hidden z-50"
          >
            {results.map((city, index) => (
              <motion.button
                key={`${city.lat}-${city.lon}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleSelect(city)}
                className={`w-full px-4 py-3 text-left hover:bg-white/5 transition-colors duration-200 flex items-center space-x-3 ${
                  index === selectedIndex ? 'bg-primary/10 border-l-4 border-primary' : ''
                }`}
              >
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium truncate">{city.name}</div>
                  <div className="text-text-muted text-sm truncate">
                    {city.state && `${city.state}, `}{city.country}
                  </div>
                </div>
              </motion.button>
            ))}

            {isLoading && results.length === 0 && (
              <div className="px-4 py-8 text-center">
                <Loader2 className="w-6 h-6 text-primary animate-spin mx-auto mb-2" />
                <p className="text-text-muted text-sm">Buscando ciudades...</p>
              </div>
            )}

            {!isLoading && results.length === 0 && query.length >= 2 && (
              <div className="px-4 py-8 text-center">
                <MapPin className="w-6 h-6 text-text-muted mx-auto mb-2" />
                <p className="text-text-muted text-sm">No se encontraron resultados</p>
                <p className="text-text-muted text-xs mt-1">Intenta con otro nombre de ciudad</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsOpen(false);
            setSelectedIndex(-1);
          }}
        />
      )}
    </div>
  );
};

export default CitySearch;