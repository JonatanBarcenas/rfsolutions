import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { LatLng } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion } from 'framer-motion';
import { Search, MapPin, Navigation } from 'lucide-react';
import toast from 'react-hot-toast';

interface InteractiveWorldMapProps {
  onLocationSelect: (lat: number, lon: number) => void;
  selectedLocation: { lat: number; lon: number } | null;
}

const InteractiveWorldMap: React.FC<InteractiveWorldMapProps> = ({ onLocationSelect, selectedLocation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSatelliteView, setIsSatelliteView] = useState(false);
  const mapRef = useRef<any>(null);

  const LocationMarker = () => {
    const [position, setPosition] = useState<LatLng | null>(null);

    useMapEvents({
      click(e) {
        setPosition(e.latlng);
        onLocationSelect(e.latlng.lat, e.latlng.lng);
        toast.success(`Ubicación seleccionada: ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`);
      },
    });

    return position === null ? null : (
      <Marker position={position}>
        <Popup>
          Ubicación seleccionada: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
        </Popup>
      </Marker>
    );
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      toast.error('Error al buscar ubicación');
    }
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          onLocationSelect(latitude, longitude);
          if (mapRef.current) {
            mapRef.current.setView([latitude, longitude], 13);
          }
          toast.success('Ubicación actual obtenida');
        },
        () => {
          toast.error('No se pudo obtener la ubicación');
        }
      );
    } else {
      toast.error('Geolocalización no soportada');
    }
  };

  const selectSearchResult = (result: any) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    onLocationSelect(lat, lon);
    if (mapRef.current) {
      mapRef.current.setView([lat, lon], 13);
    }
    setSearchResults([]);
    setSearchQuery(result.display_name);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6 h-full"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-primary">Mapa Interactivo Mundial</h2>
        <button
          onClick={() => setIsSatelliteView(!isSatelliteView)}
          className="btn-primary"
        >
          {isSatelliteView ? 'Vista Normal' : 'Vista Satelital'}
        </button>
      </div>

      <div className="relative mb-4">
        <div className="flex">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
            placeholder="Buscar ubicación..."
            className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-l-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => handleSearch(searchQuery)}
            className="px-4 py-2 bg-primary hover:bg-primary/80 rounded-r-lg transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={handleGeolocation}
            className="ml-2 px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors"
            title="Usar mi ubicación"
          >
            <Navigation className="w-5 h-5" />
          </button>
        </div>
        {searchResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-card border border-white/20 rounded-lg mt-1 z-10 max-h-60 overflow-y-auto"
          >
            {searchResults.map((result, index) => (
              <button
                key={index}
                onClick={() => selectSearchResult(result)}
                className="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors flex items-center"
              >
                <MapPin className="w-4 h-4 mr-2 text-primary" />
                {result.display_name}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      <div className="h-96 rounded-lg overflow-hidden">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
        >
          <TileLayer
            url={isSatelliteView
              ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
              : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            }
            attribution={isSatelliteView
              ? '&copy; <a href="https://www.arcgis.com/">Esri</a>'
              : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
          />
          <LocationMarker />
          {selectedLocation && (
            <Marker position={[selectedLocation.lat, selectedLocation.lon]}>
              <Popup>Ubicación seleccionada</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </motion.div>
  );
};

export default InteractiveWorldMap;