import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import InteractiveWorldMap from './InteractiveWorldMap';
import DateTimePicker from './DateTimePicker';
import WeatherLikelihoodDashboard from './WeatherLikelihoodDashboard';
import BellCurveChart from './BellCurveChart';
import AIRecommendations from './AIRecommendations';
import WeatherRadarChart from './WeatherRadarChart';
import CitySearch from './CitySearch';
import FavoritesManager from './FavoritesManager';
import WeatherWidget from './WeatherWidget';
import WeatherAlerts from './WeatherAlerts';
import WeatherTrends from './WeatherTrends';
import type { ApiResponse } from '../types/weather';
import { Download, FileText, Image } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { format } from 'date-fns';
import jsPDF from 'jspdf';
import Papa from 'papaparse';

const queryClient = new QueryClient();

const Dashboard: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lon: number; name?: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weatherData, setWeatherData] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  const fetchWeatherData = async () => {
    if (!selectedLocation) {
      toast.error('Por favor selecciona una ubicación en el mapa');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/clima', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          latitud: selectedLocation.lat,
          longitud: selectedLocation.lon,
          fecha: format(selectedDate, 'yyyy-MM-dd'),
        }),
      });

      if (!response.ok) {
        throw new Error('Error al obtener datos del clima');
      }

      const data: ApiResponse = await response.json();
      setWeatherData(data);
      toast.success('Datos climáticos obtenidos exitosamente');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al obtener datos climáticos');
    } finally {
      setIsLoading(false);
    }
  };

  const exportToCSV = () => {
    if (!weatherData) return;

    const csvData = [
      ['Métrica', 'Valor'],
      ['Temperatura Mínima', `${weatherData.datos_nasa.temperatura_minima}°C`],
      ['Temperatura Máxima', `${weatherData.datos_nasa.temperatura_maxima}°C`],
      ['Temperatura Media', `${weatherData.datos_nasa.temperatura_media}°C`],
      ['Prob. Calor Extremo', `${(weatherData.datos_nasa.prob_calor_extremo * 100).toFixed(1)}%`],
      ['Prob. Frío Extremo', `${(weatherData.datos_nasa.prob_frio_extremo * 100).toFixed(1)}%`],
      ['Prob. Lluvia', `${(weatherData.datos_nasa.prob_lluvia * 100).toFixed(1)}%`],
      ['Prob. Nieve', `${(weatherData.datos_nasa.prob_nieve * 100).toFixed(1)}%`],
      ['Prob. Vientos Fuertes', `${(weatherData.datos_nasa.prob_vientos_fuertes * 100).toFixed(1)}%`],
      ['Índice UV', weatherData.datos_nasa.indice_uv],
      ['Humedad Relativa', `${weatherData.datos_nasa.humedad_relativa_media}%`],
      ['Calidad del Aire', weatherData.datos_nasa.calidad_aire],
      ['Sensación Climática', weatherData.datos_nasa.sensacion_climatica],
    ];

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `datos_climaticos_${format(selectedDate, 'yyyy-MM-dd')}.csv`;
    link.click();
    toast.success('Datos exportados a CSV');
  };

  const exportToJSON = () => {
    if (!weatherData) return;

    const jsonString = JSON.stringify(weatherData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `datos_climaticos_${format(selectedDate, 'yyyy-MM-dd')}.json`;
    link.click();
    toast.success('Datos exportados a JSON');
  };

  const handleDismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => [...prev, alertId]);
  };

  const handleLocationSelect = (lat: number, lon: number, name?: string) => {
    setSelectedLocation({ lat, lon, name });
  };

  const exportToPDF = () => {
    if (!weatherData) {
      toast.error('No hay datos climáticos para exportar');
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text('Reporte Climático', 20, 30);
    doc.setFontSize(12);
    doc.text(`Fecha: ${format(selectedDate, 'yyyy-MM-dd')}`, 20, 50);
    doc.text(`Ubicación: ${selectedLocation?.lat.toFixed(4)}, ${selectedLocation?.lon.toFixed(4)}`, 20, 60);

    let y = 80;
    Object.entries(weatherData.datos_nasa).forEach(([key, value]) => {
      doc.text(`${key}: ${value}`, 20, y);
      y += 10;
    });

    doc.text('Recomendaciones:', 20, y + 10);
    doc.text(weatherData.recomendaciones_ai, 20, y + 20, { maxWidth: 170 });

    doc.save(`reporte_climatico_${format(selectedDate, 'yyyy-MM-dd')}.pdf`);
    toast.success('PDF generado exitosamente');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-background-start via-background-mid to-background-end pt-20">
        <Toaster position="top-right" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full space-y-8"
          >
            <header className="text-center w-full">
              <motion.h1
                className="text-4xl md:text-6xl font-bold text-primary mb-4 mx-auto"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                Dashboard Climático Interactivo
              </motion.h1>
              <motion.p
                className="text-xl text-text-secondary max-w-4xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Explora datos climáticos avanzados de la NASA con visualizaciones futuristas y predicciones probabilísticas
              </motion.p>
            </header>

            {/* Barra de controles superior */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between w-full"
            >
              <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full lg:w-auto">
                <CitySearch
                  onLocationSelect={handleLocationSelect}
                  className="flex-1 max-w-md"
                />
                <FavoritesManager
                  onLocationSelect={handleLocationSelect}
                  currentLocation={selectedLocation || undefined}
                />
              </div>

              {weatherData && (
                <WeatherWidget
                  data={weatherData.datos_nasa}
                  locationName={selectedLocation?.name}
                  compact={true}
                  className="lg:ml-4"
                />
              )}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 w-full">
            <div className="lg:col-span-2 w-full">
              <InteractiveWorldMap
                onLocationSelect={(lat: number, lon: number) => handleLocationSelect(lat, lon)}
                selectedLocation={selectedLocation}
              />
            </div>
            <div className="space-y-6 w-full">
              <DateTimePicker
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchWeatherData}
                disabled={!selectedLocation || isLoading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Cargando...' : 'Obtener Datos Climáticos'}
              </motion.button>
            </div>
          </div>

          {weatherData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 w-full flex justify-center"
            >
              <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exportToCSV}
                  className="btn-secondary flex items-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  CSV
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exportToJSON}
                  className="btn-secondary flex items-center"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  JSON
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exportToPDF}
                  className="btn-secondary flex items-center"
                >
                  <Image className="w-4 h-4 mr-2" />
                  PDF
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Alertas climáticas */}
          {weatherData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <WeatherAlerts
                data={weatherData.datos_nasa}
                onDismiss={handleDismissAlert}
                dismissedAlerts={dismissedAlerts}
              />
            </motion.div>
          )}

          <div className="space-y-6 w-full">
            <WeatherLikelihoodDashboard data={weatherData?.datos_nasa || null} isLoading={isLoading} />
            {weatherData && (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
                  <BellCurveChart data={weatherData.datos_nasa} />
                  <WeatherRadarChart data={weatherData.datos_nasa} />
                </div>
                <AIRecommendations recommendations={weatherData.recomendaciones_ai} />
                <WeatherTrends currentData={weatherData.datos_nasa} />
              </>
            )}
          </div>
          </motion.div>
        </div>
      </div>
    </QueryClientProvider>
  );
};

export default Dashboard;