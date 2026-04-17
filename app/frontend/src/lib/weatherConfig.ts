// 天气类型定义
export type WeatherType = 'clear' | 'cloudy' | 'rain' | 'snow' | 'thunderstorm' | 'windy' | 'hot' | 'mist';

export interface WeatherConfig {
  label: string;
  emoji: string;
  bgGradient: string;
  cardBg: string;
  glowColor: string;
  moodValue: number; // 0-100
  moodLabel: string;
  moodEmoji: string;
  accessories: AccessoryType[];
  dialogues: string[];
  penguinExpression: 'happy' | 'sad' | 'excited' | 'sleepy' | 'angry' | 'cool' | 'cold' | 'normal';
  particleEffect: 'rain' | 'snow' | 'none' | 'sparkle';
}

export type AccessoryType = 'sunglasses' | 'umbrella' | 'scarf' | 'hat' | 'fan' | 'raincoat' | 'earmuffs' | 'none';

export const WEATHER_CONFIGS: Record<WeatherType, WeatherConfig> = {
  clear: {
    label: '晴天',
    emoji: '☀️',
    bgGradient: 'from-amber-400/20 via-orange-300/10 to-yellow-200/5',
    cardBg: 'from-amber-500/30 to-orange-400/20',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    moodValue: 90,
    moodLabel: '开心',
    moodEmoji: '😊',
    accessories: ['sunglasses'],
    dialogues: [
      '今天天气真好！阳光暖洋洋的，出去玩吧~',
      '☀️ 紫外线指数高，记得涂防晒霜哦！',
      '这种天气最适合晒太阳了，咕咕咕~',
      '阳光明媚！我要戴上我的墨镜装酷！😎',
      '好天气让我心情超棒！要不要一起出去溜达？',
    ],
    penguinExpression: 'cool',
    particleEffect: 'sparkle',
  },
  cloudy: {
    label: '多云',
    emoji: '⛅',
    bgGradient: 'from-slate-400/20 via-gray-300/10 to-blue-200/5',
    cardBg: 'from-slate-500/30 to-gray-400/20',
    glowColor: 'rgba(148, 163, 184, 0.4)',
    moodValue: 65,
    moodLabel: '平静',
    moodEmoji: '😐',
    accessories: ['none'],
    dialogues: [
      '云朵软软的，像棉花糖一样~',
      '⛅ 多云天气，温度刚好，适合散步！',
      '不冷不热，最舒适的天气了~',
      '云这么多，说不定待会儿会下雨，要注意哦~',
      '今天天气普普通通，但我还是很可爱！',
    ],
    penguinExpression: 'normal',
    particleEffect: 'none',
  },
  rain: {
    label: '雨天',
    emoji: '🌧️',
    bgGradient: 'from-blue-500/20 via-cyan-400/10 to-sky-300/5',
    cardBg: 'from-blue-600/30 to-cyan-500/20',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    moodValue: 40,
    moodLabel: '忧郁',
    moodEmoji: '😢',
    accessories: ['umbrella', 'raincoat'],
    dialogues: [
      '下雨天，要记得带伞哦！我帮你撑着~ ☔',
      '🌧️ 雨声好好听，适合窝在家里喝热可可~',
      '出门要穿雨衣！别让自己淋湿了~',
      '下雨天有点忧郁...但有我陪着你！',
      '雨天路滑，小心开车哦！安全第一~',
    ],
    penguinExpression: 'sad',
    particleEffect: 'rain',
  },
  snow: {
    label: '雪天',
    emoji: '❄️',
    bgGradient: 'from-cyan-200/20 via-blue-100/10 to-white/5',
    cardBg: 'from-cyan-300/30 to-blue-200/20',
    glowColor: 'rgba(103, 232, 249, 0.5)',
    moodValue: 80,
    moodLabel: '兴奋',
    moodEmoji: '🤩',
    accessories: ['scarf', 'earmuffs', 'hat'],
    dialogues: [
      '❄️ 下雪啦！快去堆雪人！',
      '雪花好漂亮！每一片都是独一无二的~',
      '穿暖和点哦！我已经围上围巾了~',
      '雪天路滑，出行要小心！',
      '白茫茫的世界，好美！我想在雪地里打滚！',
    ],
    penguinExpression: 'excited',
    particleEffect: 'snow',
  },
  thunderstorm: {
    label: '雷暴',
    emoji: '⛈️',
    bgGradient: 'from-purple-600/20 via-violet-500/10 to-indigo-400/5',
    cardBg: 'from-purple-700/30 to-violet-600/20',
    glowColor: 'rgba(124, 58, 237, 0.5)',
    moodValue: 20,
    moodLabel: '害怕',
    moodEmoji: '😱',
    accessories: ['umbrella'],
    dialogues: [
      '⛈️ 雷暴天气！千万不要外出！',
      '好可怕的雷声...抱抱我好吗？',
      '打雷了！请远离树木和金属物品！',
      '雷暴天气，拔掉电器插头保安全哦！',
      '躲在家里最安全！我陪着你~',
    ],
    penguinExpression: 'angry',
    particleEffect: 'rain',
  },
  windy: {
    label: '大风',
    emoji: '💨',
    bgGradient: 'from-green-400/20 via-teal-300/10 to-emerald-200/5',
    cardBg: 'from-green-500/30 to-teal-400/20',
    glowColor: 'rgba(74, 222, 128, 0.4)',
    moodValue: 55,
    moodLabel: '紧张',
    moodEmoji: '😬',
    accessories: ['scarf'],
    dialogues: [
      '💨 风好大！我的围巾要飞走了！',
      '大风天气，出门要扶好帽子~',
      '风这么大，头发会乱掉的！',
      '抓紧东西！风力很强！',
      '大风天适合放风筝！要不要去试试？',
    ],
    penguinExpression: 'normal',
    particleEffect: 'none',
  },
  hot: {
    label: '高温',
    emoji: '🔥',
    bgGradient: 'from-red-500/20 via-orange-400/10 to-yellow-300/5',
    cardBg: 'from-red-600/30 to-orange-500/20',
    glowColor: 'rgba(239, 68, 68, 0.5)',
    moodValue: 30,
    moodLabel: '中暑',
    moodEmoji: '🥵',
    accessories: ['fan', 'sunglasses'],
    dialogues: [
      '🔥 好热！我要融化了！',
      '高温预警！减少户外活动，多喝水！',
      '这温度...企鹅不适合生存啊！',
      '空调是人类最伟大的发明！',
      '热死了！快给我一个冰淇淋！🍦',
    ],
    penguinExpression: 'sleepy',
    particleEffect: 'none',
  },
  mist: {
    label: '雾霾',
    emoji: '🌫️',
    bgGradient: 'from-gray-400/20 via-stone-300/10 to-neutral-200/5',
    cardBg: 'from-gray-500/30 to-stone-400/20',
    glowColor: 'rgba(156, 163, 175, 0.4)',
    moodValue: 35,
    moodLabel: '不适',
    moodEmoji: '😷',
    accessories: ['none'],
    dialogues: [
      '🌫️ 能见度很低，出行要注意安全！',
      '雾霾天气，记得戴口罩！',
      '空气质量不好，减少户外运动~',
      '雾蒙蒙的，感觉整个世界都模糊了...',
      '今天适合宅在家里！',
    ],
    penguinExpression: 'sleepy',
    particleEffect: 'none',
  },
};

export function getWeatherConfig(weatherType: WeatherType): WeatherConfig {
  return WEATHER_CONFIGS[weatherType] || WEATHER_CONFIGS.clear;
}

export function getRandomDialogue(weatherType: WeatherType): string {
  const config = getWeatherConfig(weatherType);
  const dialogues = config.dialogues;
  return dialogues[Math.floor(Math.random() * dialogues.length)];
}

export function getTempDescription(temp: number): string {
  if (temp >= 35) return '🔥 高温酷暑';
  if (temp >= 28) return '☀️ 炎热';
  if (temp >= 20) return '😊 舒适';
  if (temp >= 10) return '🧥 凉爽';
  if (temp >= 0) return '🧣 寒冷';
  return '❄️ 严寒';
}