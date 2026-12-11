import type { WeatherSnapshot } from '@/types';

const WEATHER_CACHE_KEY = 'cute_board_weather_cache_v1';

export function readCachedWeather(): WeatherSnapshot | null {
  try {
    const raw = localStorage.getItem(WEATHER_CACHE_KEY);
    return raw ? (JSON.parse(raw) as WeatherSnapshot) : null;
  } catch {
    return null;
  }
}

export async function fetchWeatherForCity(
  city: string,
  signal?: AbortSignal
): Promise<WeatherSnapshot | null> {
  const query = city.trim() || 'Jakarta';
  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&format=json`,
      { signal }
    );
    if (!geoRes.ok) return readCachedWeather();
    const geoJson = (await geoRes.json()) as {
      results?: Array<{ name: string; latitude: number; longitude: number }>;
    };
    const place = geoJson.results?.[0];
    if (!place) return readCachedWeather();

    const meteoRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code`,
      { signal }
    );
    if (!meteoRes.ok) return readCachedWeather();
    const meteoJson = (await meteoRes.json()) as {
      current?: { temperature_2m?: number; weather_code?: number };
    };

    const snapshot: WeatherSnapshot = {
      city: place.name,
      temperatureC: Math.round(meteoJson.current?.temperature_2m ?? 26),
      conditionCode: meteoJson.current?.weather_code ?? 0,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage error
    }
    return snapshot;
  } catch {
    return readCachedWeather();
  }
}
