# main.py
import os
import httpx
import openai
import asyncio
import requests
import xarray as xr
from fastapi import FastAPI
from dotenv import load_dotenv
from collections import defaultdict
from pydantic import BaseModel
from datetime import datetime, timedelta
from fastapi.middleware.cors import CORSMiddleware

# -------------------------------
# Constantes y Configuración
# -------------------------------
load_dotenv()

# Configuración de clientes
client_openai = openai.AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
client_http = httpx.AsyncClient(timeout=30.0)

# Claves y URLs
NASA_EARTHDATA_TOKEN = os.getenv("NASA_EARTHDATA_TOKEN")
NASA_POWER_URL = "https://power.larc.nasa.gov/api/temporal/daily/point"

# Sesión con token para NASA Earthdata
nasa_session = requests.Session()
if NASA_EARTHDATA_TOKEN:
    nasa_session.headers.update({"Authorization": f"Bearer {NASA_EARTHDATA_TOKEN}"})

# Umbrales para cálculos
UMBRAL_CALOR_EXTREMO = 35.0
UMBRAL_FRIO_EXTREMO = 0.0
UMBRAL_LLUVIA = 0.2
UMBRAL_VIENTO_FUERTE_KMH = 40.0
# Umbrales para la variable 'sensacion_climatica'
UMBRAL_SENSACION_CALIENTE = 32.0
UMBRAL_SENSACION_FRIO = 5.0
UMBRAL_SENSACION_INCOMODIDAD = 38.0
UMBRAL_SENSACION_VENTOSO_MS = 10.0
UMBRAL_SENSACION_HUMEDO = 85.0 # <-- NUEVO UMBRAL para Humedad Relativa (%)

# -------------------------------
# Configuración de la API FastAPI
# -------------------------------
app = FastAPI(
    title="Wirop API",
    description="API asíncrona optimizada que devuelve datos de la NASA y recomendaciones de IA.",
    version="3.2.1" # Versión con sensación de humedad añadida
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_event():
    await client_http.aclose()
    print("Cliente HTTP cerrado.")

# -------------------------------
# Modelos Pydantic
# -------------------------------
class LocationRequest(BaseModel):
    latitud: float
    longitud: float
    fecha: str

class NasaData(BaseModel):
    temperatura_minima: float
    temperatura_maxima: float
    temperatura_media: float
    precipitacion: float
    viento_velocidad_media: float # m/s
    humedad_relativa_media: float
    cobertura_nubosa: float
    indice_uv: float
    calidad_aire: str = "No disponible"
    concentracion_polvo: float = 0.0
    prob_calor_extremo: float
    prob_frio_extremo: float
    precipitacion_media: float
    prob_lluvia: float
    prob_nieve: float
    prob_vientos_fuertes: float
    indice_incomodidad: float
    sensacion_climatica: str

class ApiResponse(BaseModel):
    datos_nasa: NasaData
    recomendaciones_ai: str

# -------------------------------
# Funciones de Utilidad
# -------------------------------
def parsear_fecha(fecha_str: str) -> datetime:
    for fmt in ("%Y-%m-%d", "%Y/%m/%d", "%d-%m-%Y", "%d/%m/%Y"):
        try:
            return datetime.strptime(fecha_str, fmt)
        except ValueError:
            continue
    return datetime.now()

# -------------------------------
# Lógica para Datos de la NASA (Asíncrona)
# -------------------------------
async def obtener_datos_nasa_power(lat: float, lon: float, start_date: str, end_date: str) -> dict | None:
    parametros_api = ["T2M_MIN", "T2M_MAX", "T2M", "PRECTOTCORR", "WS10M", "RH2M", "ALLSKY_SFC_UV_INDEX", "ALLSKY_SFC_SW_DWN", "CLRSKY_SFC_SW_DWN"]
    params = {'parameters': ",".join(parametros_api), 'community': 'AG', 'latitude': str(lat), 'longitude': str(lon), 'start': start_date, 'end': end_date, 'format': 'JSON'}
    try:
        response = await client_http.get(NASA_POWER_URL, params=params)
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as e:
        print(f"Error HTTP en NASA POWER: {e.response.status_code} - {e.response.text}")
    except httpx.RequestError as e:
        print(f"Error de red en NASA POWER: {e}")
    return None

async def obtener_datos_calidad_aire(lat: float, lon: float, fecha_obj: datetime) -> dict | None:
    if fecha_obj > datetime.now() - timedelta(days=30): return None
    
    def _blocking_io_call():
        try:
            url = (f'dap4://goldsmr4.gesdisc.eosdis.nasa.gov/opendap/MERRA2/M2T1NXAER.5.12.4/'
                   f'{fecha_obj.year}/{str(fecha_obj.month).zfill(2)}/MERRA2_400.tavg1_2d_aer_Nx.{fecha_obj.strftime("%Y%m%d")}.nc4')
            
            store = xr.backends.PydapDataStore.open(url, session=nasa_session)
            with xr.open_dataset(store) as ds:
                datos_punto = ds.sel(lon=lon, lat=lat, method='nearest').mean(dim='time')
                concentracion_polvo = (datos_punto['DUCMASS'].values * 1e9) / 1000
                calidad = "Buena" if concentracion_polvo <= 35 else ("Moderada" if concentracion_polvo <= 75 else "Mala")
                return {"calidad_aire": calidad, "concentracion_polvo": round(float(concentracion_polvo), 2)}
        except Exception as e:
            print(f"Fallo al obtener datos de calidad del aire para {fecha_obj.date()}: {e}")
            return None
    
    return await asyncio.to_thread(_blocking_io_call)

async def calcular_probabilidades_historicas(lat: float, lon: float, fecha_obj: datetime) -> dict:
    dia_del_anio = fecha_obj.timetuple().tm_yday
    end_year = datetime.now().year - 1
    start_year = end_year - 20
    start_date = (datetime(start_year, 1, 1) + timedelta(days=dia_del_anio - 4)).strftime("%Y%m%d")
    end_date = (datetime(end_year, 1, 1) + timedelta(days=dia_del_anio + 2)).strftime("%Y%m%d")
    
    data = await obtener_datos_nasa_power(lat, lon, start_date, end_date)
    
    default_result = {"prob_calor_extremo": 0.0, "prob_frio_extremo": 0.0, "prob_lluvia": 0.0, "prob_nieve": 0.0, "prob_vientos_fuertes": 0.0, "precipitacion_media": 0.0}
    if not data or 'properties' not in data or 'parameter' not in data['properties']: return default_result

    param = data['properties']['parameter']
    temps_max = [v for v in param.get('T2M_MAX', {}).values() if v != -999]
    temps_min = [v for v in param.get('T2M_MIN', {}).values() if v != -999]
    precipitaciones = [p for p in param.get('PRECTOTCORR', {}).values() if p != -999]
    vientos_kmh = [v * 3.6 for v in param.get('WS10M', {}).values() if v != -999]
    total_dias = len(temps_max)
    if total_dias == 0: return default_result

    return {
        "prob_calor_extremo": round(sum(1 for t in temps_max if t > UMBRAL_CALOR_EXTREMO) / total_dias, 2),
        "prob_frio_extremo": round(sum(1 for t in temps_min if t < UMBRAL_FRIO_EXTREMO) / total_dias, 2),
        "prob_lluvia": round(sum(1 for p in precipitaciones if p > UMBRAL_LLUVIA) / total_dias, 2),
        "prob_nieve": round(sum(1 for t_min, p in zip(temps_min, precipitaciones) if t_min <= 0 and p > 0.1) / total_dias, 2),
        "prob_vientos_fuertes": round(sum(1 for v in vientos_kmh if v > UMBRAL_VIENTO_FUERTE_KMH) / total_dias, 2),
        "precipitacion_media": round(sum(precipitaciones) / len(precipitaciones), 2) if precipitaciones else 0.0
    }

def calcular_indice_incomodidad(T: float | None, R: float | None) -> float:
    if T is None or R is None or T < 26.7 or R < 40: return T if T is not None else 0.0
    return round(-8.7847 + 1.6114*T + 2.3385*R - 0.1461*T*R - 0.0123*T**2 - 0.0164*R**2 + 0.0022*T**2*R + 0.0007*T*R**2 - 0.0000036*T**2*R**2, 2)

def determinar_sensacion_climatica(datos: NasaData) -> str:
    """Asigna una etiqueta descriptiva al clima basada en umbrales."""
    if datos.indice_incomodidad > UMBRAL_SENSACION_INCOMODIDAD:
        return "Muy incómodo"
    if datos.temperatura_maxima > UMBRAL_SENSACION_CALIENTE:
        return "Muy caluroso"
    if datos.temperatura_minima < UMBRAL_SENSACION_FRIO:
        return "Muy frío"
    if datos.humedad_relativa_media > UMBRAL_SENSACION_HUMEDO: # <-- LÓGICA AÑADIDA
        return "Muy húmedo"
    if datos.viento_velocidad_media > UMBRAL_SENSACION_VENTOSO_MS:
        return "Ventoso"
    return "Agradable"

async def obtener_recomendaciones_ai(lat: float, lon: float, fecha: str) -> str:
    prompt = f"Proporciona recomendaciones climáticas en 3 frases para una persona en latitud {lat}, longitud {lon} el día {fecha}. Incluye sugerencias sobre ropa, protección solar y precauciones."
    try:
        response = await client_openai.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "Eres un experto en clima y meteorología."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7, max_tokens=300
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        print(f"Error al obtener recomendaciones de IA: {e}")
        return "Se recomienda ropa cómoda, llevar protector solar y un abrigo ligero."

# -------------------------------
# Endpoint Principal
# -------------------------------
@app.post("/clima", response_model=ApiResponse)
async def obtener_clima(datos: LocationRequest):
    lat, lon, fecha_str = datos.latitud, datos.longitud, datos.fecha
    fecha_obj = parsear_fecha(fecha_str)

    task_historicos = calcular_probabilidades_historicas(lat, lon, fecha_obj)
    task_recomendaciones = obtener_recomendaciones_ai(lat, lon, fecha_str)
    
    datos_clima_diarios = {}
    datos_calidad_aire_nasa = {"calidad_aire": "No disponible", "concentracion_polvo": 0.0}

    if fecha_obj.date() >= datetime.now().date():
        tasks_clima_futuro = [
            obtener_datos_nasa_power(lat, lon, fecha_obj.replace(year=datetime.now().year - i).strftime("%Y%m%d"), fecha_obj.replace(year=datetime.now().year - i).strftime("%Y%m%d"))
            for i in range(1, 4)
        ]
        
        fecha_aire_a_buscar = fecha_obj.replace(year=datetime.now().year - 1)
        task_calidad_aire_futuro = obtener_datos_calidad_aire(lat, lon, fecha_aire_a_buscar)
        
        resultados_clima, datos_calidad_aire_estimados, datos_historicos_nasa, recomendaciones = await asyncio.gather(
            asyncio.gather(*tasks_clima_futuro),
            task_calidad_aire_futuro,
            task_historicos,
            task_recomendaciones
        )
        
        if datos_calidad_aire_estimados:
            datos_calidad_aire_nasa = datos_calidad_aire_estimados
        
        datos_acumulados = defaultdict(list)
        for data in resultados_clima:
             if data and 'properties' in data and 'parameter' in data['properties']:
                for param, values in data['properties']['parameter'].items():
                    valor_dia = list(values.values())[0]
                    if valor_dia != -999: datos_acumulados[param].append(valor_dia)
        
        datos_clima_diarios = {param: round(sum(valores) / len(valores), 2) for param, valores in datos_acumulados.items() if valores}

    else:
        fecha_api = fecha_obj.strftime("%Y%m%d")
        task_clima_pasado = obtener_datos_nasa_power(lat, lon, fecha_api, fecha_api)
        task_calidad_aire_pasado = obtener_datos_calidad_aire(lat, lon, fecha_obj)

        data_clima, data_calidad_aire, datos_historicos_nasa, recomendaciones = await asyncio.gather(
            task_clima_pasado, task_calidad_aire_pasado, task_historicos, task_recomendaciones
        )

        if data_clima and 'properties' in data_clima and 'parameter' in data_clima['properties']:
            datos_clima_diarios = {p: (v if (v := list(val.values())[0]) != -999 else 0.0) for p, val in data_clima['properties']['parameter'].items()}
        if data_calidad_aire:
            datos_calidad_aire_nasa = data_calidad_aire

    all_sky = datos_clima_diarios.get("ALLSKY_SFC_SW_DWN", 0.0)
    clear_sky = datos_clima_diarios.get("CLRSKY_SFC_SW_DWN", 1.0)
    nubosidad_nasa = round(max(0, min(100, (1 - (all_sky / clear_sky)) * 100)), 2) if clear_sky > 0 else 0.0

    nasa_response = NasaData(
        temperatura_minima=datos_clima_diarios.get("T2M_MIN", 0.0),
        temperatura_maxima=datos_clima_diarios.get("T2M_MAX", 0.0),
        temperatura_media=datos_clima_diarios.get("T2M", 0.0),
        precipitacion=datos_clima_diarios.get("PRECTOTCORR", 0.0),
        viento_velocidad_media=datos_clima_diarios.get("WS10M", 0.0),
        humedad_relativa_media=datos_clima_diarios.get("RH2M", 0.0),
        cobertura_nubosa=nubosidad_nasa,
        indice_uv=datos_clima_diarios.get("ALLSKY_SFC_UV_INDEX", 0.0),
        calidad_aire=datos_calidad_aire_nasa["calidad_aire"],
        concentracion_polvo=datos_calidad_aire_nasa["concentracion_polvo"],
        **datos_historicos_nasa,
        indice_incomodidad=calcular_indice_incomodidad(datos_clima_diarios.get("T2M"), datos_clima_diarios.get("RH2M")),
        sensacion_climatica="Calculando..."
    )

    nasa_response.sensacion_climatica = determinar_sensacion_climatica(nasa_response)

    return ApiResponse(
        datos_nasa=nasa_response,
        recomendaciones_ai=recomendaciones
    )