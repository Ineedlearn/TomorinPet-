import React, { useState } from 'react';
import PenguinAssistant from '../components/PenguinAssistant';
import WeatherPanel from '../components/WeatherPanel';
import { useWeather } from '../hooks/useWeather';
import { getWeatherConfig } from '../lib/weatherConfig';

const Index: React.FC = () => {
  const [cityOverride, setCityOverride] = useState<string | undefined>(undefined);
  const { weather, loading, error, lastUpdated, refresh } = useWeather(cityOverride);

  const config = weather ? getWeatherConfig(weather.weather_type) : null;

  const handleCityChange = (city: string) => {
    setCityOverride(city);
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}
    >
      {/* 动态背景光晕 */}
      {config && (
        <>
          <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 transition-all duration-2000 pointer-events-none"
            style={{ background: config.glowColor }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15 transition-all duration-2000 pointer-events-none"
            style={{ background: config.glowColor }}
          />
        </>
      )}

      {/* 星星背景 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.1,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* 主内容区域 */}
      <div className="relative z-10 w-full max-w-4xl mx-auto">
        {/* 顶部标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            🐧 企鹅桌面小助手
          </h1>
          <p className="text-white/50 text-sm">天气联动 · 实时互动 · 可爱陪伴</p>
        </div>

        {/* 主要内容布局 */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 justify-center">

          {/* 左侧：天气面板 */}
          <div className="w-full lg:w-72 order-2 lg:order-1">
            <WeatherPanel
              weather={weather}
              loading={loading}
              error={error}
              lastUpdated={lastUpdated}
              onRefresh={refresh}
              onCityChange={handleCityChange}
              currentCity={cityOverride}
            />

            {/* 天气配件说明 */}
            {config && config.accessories.filter(a => a !== 'none').length > 0 && (
              <div className="mt-4 rounded-2xl p-4 backdrop-blur-md border border-white/10"
                   style={{ background: 'rgba(15, 23, 42, 0.85)' }}>
                <div className="text-white/70 text-xs font-medium mb-2">🎽 今日装备</div>
                <div className="flex flex-wrap gap-2">
                  {config.accessories.filter(a => a !== 'none').map((acc, i) => {
                    const accLabels: Record<string, string> = {
                      sunglasses: '😎 太阳镜',
                      umbrella: '☔ 雨伞',
                      scarf: '🧣 围巾',
                      hat: '🎩 帽子',
                      fan: '🪭 扇子',
                      raincoat: '🧥 雨衣',
                      earmuffs: '🎧 耳罩',
                    };
                    return (
                      <span key={i} className="px-2 py-1 bg-white/10 rounded-full text-white/80 text-xs">
                        {accLabels[acc] || acc}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 中间：企鹅主体 */}
          <div className="order-1 lg:order-2 flex-shrink-0">
            <div
              className="rounded-3xl p-8 backdrop-blur-md border border-white/10 transition-all duration-1000"
              style={{
                background: 'linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.9))',
                boxShadow: config
                  ? `0 20px 60px ${config.glowColor}, 0 0 0 1px rgba(255,255,255,0.05)`
                  : '0 20px 60px rgba(0,0,0,0.5)',
                minWidth: '280px',
              }}
            >
              <PenguinAssistant weather={weather} loading={loading} />
            </div>
          </div>

          {/* 右侧：天气详情和快捷信息 */}
          <div className="w-full lg:w-72 order-3 space-y-4">
            {/* 天气状态卡片 */}
            <div className="rounded-2xl p-4 backdrop-blur-md border border-white/10"
                 style={{ background: 'rgba(15, 23, 42, 0.85)' }}>
              <div className="text-white/70 text-xs font-medium mb-3">🌡️ 天气状态</div>
              {weather ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">天气类型</span>
                    <span className="text-white text-sm font-medium">
                      {config?.emoji} {config?.label}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">当前温度</span>
                    <span className="text-white text-sm font-medium">{Math.round(weather.temp)}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">天气描述</span>
                    <span className="text-white text-sm font-medium">{weather.weather_desc}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">企鹅心情</span>
                    <span className="text-sm">{config?.moodEmoji} {config?.moodLabel}</span>
                  </div>
                </div>
              ) : (
                <div className="text-white/40 text-sm text-center py-2">加载中...</div>
              )}
            </div>

            {/* 天气建议卡片 */}
            {config && (
              <div
                className="rounded-2xl p-4 backdrop-blur-md border border-white/10 transition-all duration-1000"
                style={{
                  background: 'rgba(15, 23, 42, 0.85)',
                  borderColor: config.glowColor.replace('0.4)', '0.25)').replace('0.5)', '0.25)'),
                }}
              >
                <div className="text-white/70 text-xs font-medium mb-2">💡 企鹅建议</div>
                <div className="text-white/80 text-sm leading-relaxed">
                  {weather?.weather_type === 'clear' && '☀️ 天气晴好，适合户外活动！记得防晒~'}
                  {weather?.weather_type === 'cloudy' && '⛅ 多云天气，温度适宜，可以出门散步~'}
                  {weather?.weather_type === 'rain' && '🌧️ 雨天出行，记得带伞！路面湿滑注意安全~'}
                  {weather?.weather_type === 'snow' && '❄️ 雪天路滑，注意保暖！出行要小心~'}
                  {weather?.weather_type === 'thunderstorm' && '⛈️ 雷暴天气，请留在室内！远离树木和金属~'}
                  {weather?.weather_type === 'windy' && '💨 大风天气，注意防风！固定好随身物品~'}
                  {weather?.weather_type === 'hot' && '🔥 高温天气，多喝水！减少户外活动~'}
                  {weather?.weather_type === 'mist' && '🌫️ 能见度低，驾车减速！记得戴口罩~'}
                </div>
              </div>
            )}

            {/* 快捷功能提示 */}
            <div className="rounded-2xl p-4 backdrop-blur-md border border-white/10"
                 style={{ background: 'rgba(15, 23, 42, 0.85)' }}>
              <div className="text-white/70 text-xs font-medium mb-2">✨ 互动提示</div>
              <div className="space-y-1.5 text-white/50 text-xs">
                <div>🐧 点击企鹅 → 随机台词</div>
                <div>🔄 点击刷新 → 更新天气</div>
                <div>🔍 搜索城市 → 切换位置</div>
                <div>⏱️ 每30分钟自动刷新</div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="text-center mt-8 text-white/20 text-xs">
          🐧 企鹅小助手 · 天气联动版 · 数据来源 OpenWeatherMap
        </div>
      </div>
    </div>
  );
};

export default Index;