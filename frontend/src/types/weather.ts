export interface WeatherData {
  temperatura_minima: number;
  temperatura_maxima: number;
  temperatura_media: number;
  precipitacion: number;
  viento_velocidad_media: number;
  humedad_relativa_media: number;
  cobertura_nubosa: number;
  indice_uv: number;
  calidad_aire: string;
  concentracion_polvo: number;
  prob_calor_extremo: number;
  prob_frio_extremo: number;
  precipitacion_media: number;
  prob_lluvia: number;
  prob_nieve: number;
  prob_vientos_fuertes: number;
  indice_incomodidad: number;
  sensacion_climatica: string;
}

export interface ApiResponse {
  datos_nasa: WeatherData;
  recomendaciones_ai: string;
}