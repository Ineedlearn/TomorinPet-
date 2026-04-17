import { useState, useEffect, useCallback, useRef } from 'react';
import { createClient } from '@metagptx/web-sdk';
import type { WeatherType } from '../lib/weatherConfig';

const client = createClient();

export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather_main: string;
  weather_desc: string;
  weather_type: WeatherType;
  icon: string;
}

const REFRESH_INTERVAL = 30 * 60 * 1000; // 30分钟
const CACHE_PREFIX = 'penguin_weather_';
const CACHE_TTL = 30 * 60 * 1000;

interface CachedWeather {
  data: WeatherData;
  timestamp: number;
}

function getCacheKey(city?: string) {
  return CACHE_PREFIX + (city || 'auto');
}

function getCache(city?: string): WeatherData | null {
  try {
    const raw = localStorage.getItem(getCacheKey(city));
    if (!raw) return null;
    const parsed: CachedWeather = JSON.parse(raw);
    if (Date.now() - parsed.timestamp < CACHE_TTL) return parsed.data;
    localStorage.removeItem(getCacheKey(city));
  } catch {
    // ignore
  }
  return null;
}

function setCache(city: string | undefined, data: WeatherData) {
  try {
    const cacheData: CachedWeather = { data, timestamp: Date.now() };
    localStorage.setItem(getCacheKey(city), JSON.stringify(cacheData));
  } catch {
    // ignore
  }
}

export function useWeather(cityOverride?: string) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchWeather = useCallback(
    async (forceRefresh = false) => {
      // 取消上一次请求
      if (abortRef.current) {
        abortRef.current.abort();
      }
      abortRef.current = new AbortController();

      // 先检查缓存（非强制刷新时）
      if (!forceRefresh) {
        const cached = getCache(cityOverride);
        if (cached) {
          setWeather(cached);
          setLastUpdated(new Date());
          setLoading(false);
          return;
        }
      }

      setLoading(true);
      setError(null);

      try {
        const params: Record<string, string> = {};
        if (cityOverride) {
          params.city = cityOverride;
        }

        const response = await client.apiCall.invoke({
          url: '/api/v1/weather/current',
          method: 'GET',
          data: params,
        });

        const data = response.data as WeatherData;
        setWeather(data);
        setLastUpdated(new Date());
        setCache(cityOverride, data);
        setError(null);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        console.error('Weather fetch error:', err);
        setError('天气获取失败，显示默认数据');
        // 尝试使用旧缓存（即使过期）
        const staleCache = localStorage.getItem(getCacheKey(cityOverride));
        if (staleCache) {
          try {
            const parsed: CachedWeather = JSON.parse(staleCache);
            setWeather(parsed.data);
          } catch {
            setWeather(getDefaultWeather());
          }
        } else {
          setWeather(getDefaultWeather());
        }
      } finally {
        setLoading(false);
      }
    },
    [cityOverride]
  );

  // 城市变化时立即重新获取
  useEffect(() => {
    fetchWeather(true);
    const interval = setInterval(() => fetchWeather(true), REFRESH_INTERVAL);
    return () => {
      clearInterval(interval);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [fetchWeather]);

  const refresh = useCallback(() => fetchWeather(true), [fetchWeather]);

  return { weather, loading, error, lastUpdated, refresh };
}

function getDefaultWeather(): WeatherData {
  return {
    city: '北京',
    country: 'CN',
    temp: 22,
    feels_like: 21,
    humidity: 45,
    wind_speed: 3.5,
    weather_main: 'Clear',
    weather_desc: '晴天',
    weather_type: 'clear',
    icon: '01d',
  };
}