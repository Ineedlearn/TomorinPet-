import React, { useState, useEffect, useCallback, useRef } from 'react';
import WeatherAccessories from './WeatherAccessories';
import type { WeatherData } from '../hooks/useWeather';
import { getWeatherConfig, getRandomDialogue } from '../lib/weatherConfig';

// 导入语音文件
import sound1 from '/高松灯语音1.mp3';
import sound2 from '/高松灯语音2.mp3';
import sound3 from '/高松灯语音3.mp3';
import sound4 from '/高松灯语音4.mp3';
import sound5 from '/高松灯语音5.mp3';

const voiceFiles = [sound1, sound2, sound3, sound4, sound5];

interface PenguinAssistantProps {
  weather: WeatherData | null;
  loading: boolean;
}

const PenguinAssistant: React.FC<PenguinAssistantProps> = ({ weather, loading }) => {
  const [dialogue, setDialogue] = useState<string>('你好！我是企鹅小助手~ 正在获取天气中...');
  const [showDialogue, setShowDialogue] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number }>>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const config = weather ? getWeatherConfig(weather.weather_type) : null;

  // 播放随机语音
  const playRandomVoice = useCallback(() => {
    // 停止当前播放的音频
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // 随机选择一个语音文件
    const randomSound = voiceFiles[Math.floor(Math.random() * voiceFiles.length)];
    const audio = new Audio(randomSound);

    audio.volume = 0.8; // 设置音量
    audio.play().catch(err => {
      console.error('音频播放失败:', err);
    });

    audioRef.current = audio;
  }, []);

  // 天气变化时更新台词
  useEffect(() => {
    if (weather && config) {
      const newDialogue = getRandomDialogue(weather.weather_type);
      setShowDialogue(false);
      setTimeout(() => {
        setDialogue(newDialogue);
        setShowDialogue(true);
      }, 300);
    }
  }, [weather?.weather_type]);

  // 粒子效果
  useEffect(() => {
    if (!config) return;
    if (config.particleEffect === 'rain' || config.particleEffect === 'snow') {
      const newParticles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setParticles(newParticles);
    } else {
      setParticles([]);
    }
  }, [config?.particleEffect]);

  const handlePenguinClick = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setBounce(true);

    // 播放随机语音
    playRandomVoice();

    // 随机新台词
    if (weather) {
      const newDialogue = getRandomDialogue(weather.weather_type);
      setShowDialogue(false);
      setTimeout(() => {
        setDialogue(newDialogue);
        setShowDialogue(true);
      }, 150);
    }

    setTimeout(() => {
      setBounce(false);
      setIsAnimating(false);
    }, 600);
  }, [isAnimating, weather, playRandomVoice]);

  const getBgStyle = () => {
    if (!config) return { background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' };
    return {
      background: `radial-gradient(circle, ${config.glowColor} 0%, transparent 70%)`,
    };
  };

  return (
    <div className="penguin-container relative flex flex-col items-center">
      {/* 粒子效果 */}
      {particles.length > 0 && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl" style={{ zIndex: 1 }}>
          {particles.map((p) => (
            <div
              key={p.id}
              className={`absolute w-1 rounded-full ${config?.particleEffect === 'snow' ? 'bg-white' : 'bg-blue-300'}`}
              style={{
                left: `${p.x}%`,
                top: '-10px',
                height: config?.particleEffect === 'snow' ? '6px' : '12px',
                animation: `fall ${1.5 + p.delay}s linear infinite`,
                animationDelay: `${p.delay}s`,
                opacity: 0.7,
              }}
            />
          ))}
        </div>
      )}

      {/* 企鹅光晕背景 */}
      <div
        className="absolute inset-0 rounded-full blur-3xl transition-all duration-1000"
        style={{ ...getBgStyle(), zIndex: 0 }}
      />

      {/* 对话气泡 */}
      <div
        className={`relative z-20 mb-4 max-w-xs transition-all duration-300 ${
          showDialogue ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl rounded-bl-sm px-4 py-3 shadow-xl border border-white/50">
          <p className="text-gray-800 text-sm font-medium leading-relaxed">{dialogue}</p>
        </div>
        {/* 气泡尾巴 */}
        <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white/95 border-b border-r border-white/50"
             style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
      </div>

      {/* 企鹅主体 */}
      <div
        className={`relative cursor-pointer select-none transition-all duration-300 ${
          bounce ? 'scale-110' : 'scale-100'
        } hover:scale-105 active:scale-95`}
        style={{
          width: '180px',
          height: '180px',
          zIndex: 10,
          filter: loading ? 'grayscale(50%) opacity(0.7)' : 'none',
        }}
        onClick={handlePenguinClick}
        title="点击我说话！"
      >
        {/* 企鹅图片 */}
        <img
          src="/penguin.jpg"
          alt="企鹅小助手"
          className="w-full h-full object-contain rounded-full"
          style={{
            filter: config ? `drop-shadow(0 0 20px ${config.glowColor})` : 'none',
            transition: 'filter 1s ease',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/penguin2.webp';
          }}
        />

        {/* 天气配件叠加层 */}
        {config && weather && (
          <WeatherAccessories
            accessories={config.accessories}
            weatherType={weather.weather_type}
          />
        )}

        {/* 天气类型标签 */}
        {config && (
          <div
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white whitespace-nowrap shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${config.glowColor}, rgba(0,0,0,0.5))`,
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {config.emoji} {config.label}
          </div>
        )}
      </div>

      {/* 企鹅阴影 */}
      <div
        className="mt-6 rounded-full blur-md transition-all duration-1000"
        style={{
          width: '120px',
          height: '20px',
          background: config ? config.glowColor : 'rgba(100,100,100,0.3)',
          opacity: 0.4,
        }}
      />

      {/* 点击提示 */}
      <p className="mt-4 text-white/40 text-xs animate-pulse">点击企鹅互动 ✨</p>
    </div>
  );
};

export default PenguinAssistant;