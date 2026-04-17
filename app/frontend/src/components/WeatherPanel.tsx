import React, { useState } from 'react';
import { RefreshCw, MapPin, Droplets, Wind, Thermometer, Search, X } from 'lucide-react';
import type { WeatherData } from '../hooks/useWeather';
import { getWeatherConfig, getTempDescription } from '../lib/weatherConfig';

interface WeatherPanelProps {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  onRefresh: () => void;
  onCityChange: (city: string) => void;
  currentCity?: string;
}

const QUICK_CITIES = ['北京', '上海', '广州', '深圳', '成都', '杭州', '武汉', '西安'];

const WeatherPanel: React.FC<WeatherPanelProps> = ({
  weather,
  loading,
  error,
  lastUpdated,
  onRefresh,
  onCityChange,
  currentCity,
}) => {
  const [cityInput, setCityInput] = useState('');
  const [showQuickCities, setShowQuickCities] = useState(true);
  const config = weather ? getWeatherConfig(weather.weather_type) : null;

  const handleCitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = cityInput.trim();
    if (trimmed) {
      onCityChange(trimmed);
      setCityInput('');
      setShowQuickCities(true);
    }
  };

  const handleQuickCity = (city: string) => {
    onCityChange(city);
    setCityInput('');
    setShowQuickCities(true);
  };

  const handleClear = () => {
    setCityInput('');
    setShowQuickCities(true);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div
      className="weather-panel rounded-2xl p-5 backdrop-blur-md border border-white/10"
      style={{
        background: 'rgba(15, 23, 42, 0.85)',
        boxShadow: config ? `0 8px 32px ${config.glowColor}` : '0 8px 32px rgba(0,0,0,0.3)',
        borderColor: config ? config.glowColor.replace('0.4)', '0.2)').replace('0.5)', '0.2)') : 'rgba(255,255,255,0.1)',
      }}
    >
      {/* 标题栏 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{config?.emoji || '🌤️'}</span>
          <span className="text-white font-bold text-lg">天气信息</span>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="p-2 rounded-full hover:bg-white/10 transition-all duration-200 text-white/70 hover:text-white disabled:opacity-40"
          title="刷新天气"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* 城市搜索框 - 移到顶部更显眼 */}
      <div className="mb-4">
        <form onSubmit={handleCitySubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            <input
              type="text"
              value={cityInput}
              onChange={(e) => {
                setCityInput(e.target.value);
                setShowQuickCities(true);
              }}
              onFocus={() => setShowQuickCities(true)}
              placeholder="搜索城市（如：上海）"
              className="w-full bg-white/10 border border-white/20 rounded-xl pl-8 pr-8 py-2.5 text-white text-sm placeholder-white/40 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all"
            />
            {cityInput && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={!cityInput.trim() || loading}
            className="px-4 py-2.5 rounded-xl text-white text-sm font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: config ? config.glowColor.replace('0.4)', '0.7)').replace('0.5)', '0.7)') : 'rgba(56,189,248,0.7)',
            }}
          >
            搜索
          </button>
        </form>

        {/* 快捷城市选择 */}
        {showQuickCities && (
          <div className="mt-2 p-2 bg-white/5 rounded-xl border border-white/10">
            <div className="text-white/40 text-xs mb-2 px-1">热门城市</div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleQuickCity(city)}
                  className="px-2.5 py-1 rounded-lg text-xs text-white/70 hover:text-white transition-all duration-150 hover:bg-white/20"
                  style={{
                    background: currentCity === city ? 'rgba(56,189,248,0.3)' : 'rgba(255,255,255,0.08)',
                    border: currentCity === city ? '1px solid rgba(56,189,248,0.5)' : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-8 gap-3">
          <div className="w-10 h-10 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span className="text-white/60 text-sm">正在获取天气...</span>
        </div>
      ) : weather ? (
        <>
          {/* 城市和温度 */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-1 text-white/70 text-sm mb-1">
                <MapPin size={12} />
                <span className="font-medium">{weather.city}{weather.country ? `, ${weather.country}` : ''}</span>
              </div>
              <div className="text-5xl font-bold text-white leading-none">
                {Math.round(weather.temp)}°
              </div>
              <div className="text-white/60 text-sm mt-1">{getTempDescription(weather.temp)}</div>
            </div>
            <div className="text-right">
              <div className="text-4xl mb-1">{config?.emoji}</div>
              <div className="text-white font-medium text-sm">{config?.label}</div>
              <div className="text-white/60 text-xs">{weather.weather_desc}</div>
            </div>
          </div>

          {/* 详细数据 */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <Thermometer size={14} className="text-orange-300 mx-auto mb-1" />
              <div className="text-white text-sm font-medium">{Math.round(weather.feels_like)}°</div>
              <div className="text-white/50 text-xs">体感</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <Droplets size={14} className="text-blue-300 mx-auto mb-1" />
              <div className="text-white text-sm font-medium">{weather.humidity}%</div>
              <div className="text-white/50 text-xs">湿度</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <Wind size={14} className="text-green-300 mx-auto mb-1" />
              <div className="text-white text-sm font-medium">{weather.wind_speed}m/s</div>
              <div className="text-white/50 text-xs">风速</div>
            </div>
          </div>

          {/* 心情状态 */}
          {config && (
            <div className="bg-white/10 rounded-xl p-3 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/70 text-xs">企鹅心情</span>
                <span className="text-sm">{config.moodEmoji} {config.moodLabel}</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${config.moodValue}%`,
                    background:
                      config.moodValue > 70
                        ? 'linear-gradient(90deg, #4ade80, #22c55e)'
                        : config.moodValue > 40
                        ? 'linear-gradient(90deg, #fbbf24, #f59e0b)'
                        : 'linear-gradient(90deg, #f87171, #ef4444)',
                  }}
                />
              </div>
            </div>
          )}

          {/* 更新时间 */}
          {lastUpdated && (
            <div className="text-white/40 text-xs text-center">
              最后更新: {formatTime(lastUpdated)}
            </div>
          )}
        </>
      ) : (
        <div className="text-white/60 text-center py-4">暂无天气数据</div>
      )}

      {error && (
        <div className="mt-2 px-3 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-300/80 text-xs text-center">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
};

export default WeatherPanel;