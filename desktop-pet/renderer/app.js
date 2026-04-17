// 全局变量
let currentWeather = null;
let audioContext = null;
let isSpeaking = false;

// 天气配置
const weatherConfig = {
    clear: { icon: '☀️', description: '晴朗', accessories: ['🕶️'], color: '#ffeb3b' },
    clouds: { icon: '☁️', description: '多云', accessories: [], color: '#90caf9' },
    rain: { icon: '🌧️', description: '雨天', accessories: ['☂️', '🧥'], color: '#42a5f5' },
    snow: { icon: '❄️', description: '雪天', accessories: ['🧣', '🎧', '🧢'], color: '#e3f2fd' },
    thunderstorm: { icon: '⛈️', description: '雷阵雨', accessories: ['☂️'], color: '#5c6bc0' },
    drizzle: { icon: '🌦️', description: '小雨', accessories: ['☂️'], color: '#7986cb' },
    mist: { icon: '🌫️', description: '雾天', accessories: ['🧣'], color: '#9e9e9e' }
};

// 台词库
const dialogues = {
    default: [
        "今天天气真不错呢~",
        "要不要和我一起玩？",
        "记得多喝水哦~",
        "你今天还好吗？",
        "我有点饿了...",
        "天气变冷了呢~"
    ],
    clear: [
        "阳光明媚，好心情！",
        "今天适合出门散步~",
        "要不要晒晒太阳？",
        "晴天真是太好啦！"
    ],
    rain: [
        "记得带伞出门哦~",
        "雨天的声音很舒服呢",
        "外面下雨了，要注意保暖",
        "雨天最适合看书了~"
    ],
    snow: [
        "下雪了！好漂亮！",
        "要不要一起堆雪人？",
        "雪天要注意保暖哦~",
        "雪花真美丽！"
    ]
};

// 语音文件列表
const voiceFiles = [
    '../sounds/voice1.mp3',
    '../sounds/voice2.mp3',
    '../sounds/voice3.mp3',
    '../sounds/voice4.mp3',
    '../sounds/voice5.mp3'
];

// 音频播放函数
function playRandomVoice() {
    const randomIndex = Math.floor(Math.random() * voiceFiles.length);
    const audio = new Audio(voiceFiles[randomIndex]);

    audio.volume = 0.8;
    audio.play()
        .then(() => {
            console.log('语音播放成功');
        })
        .catch(err => {
            console.log('语音播放失败:', err);
            // 如果播放失败，显示替代信息
            showDialogue("(语音播放中...)");
        });

    return audio;
}

// 显示对话气泡
function showDialogue(text, duration = 3000) {
    const bubble = document.getElementById('dialogue');
    bubble.textContent = text;
    bubble.classList.add('show');

    setTimeout(() => {
        bubble.classList.remove('show');
    }, duration);
}

// 获取随机台词
function getRandomDialogue(weatherType = 'default') {
    const dialoguesForType = dialogues[weatherType] || dialogues.default;
    return dialoguesForType[Math.floor(Math.random() * dialoguesForType.length)];
}

// 获取天气数据
async function fetchWeatherData(city) {
    try {
        // 这里使用OpenWeatherMap API，需要替换为你的API key
        const API_KEY = 'your_api_key_here'; // 替换为实际的API key
        const url = city
            ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=zh_cn`
            : `https://api.openweathermap.org/data/2.5/weather?q=auto:ip&appid=${API_KEY}&units=metric&lang=zh_cn`;

        // 临时使用模拟数据，实际使用时取消注释并添加真实API key
        // const response = await axios.get(url);
        // return response.data;

        // 模拟数据
        return {
            main: {
                temp: 22,
                feels_like: 21,
                humidity: 45
            },
            weather: [{
                main: 'Clear',
                description: '晴朗'
            }],
            wind: {
                speed: 12
            },
            name: city || '本地'
        };

    } catch (error) {
        console.error('获取天气失败:', error);
        return null;
    }
}

// 更新天气显示
function updateWeatherDisplay(weatherData) {
    if (!weatherData) return;

    const temp = Math.round(weatherData.main.temp);
    const feelsLike = Math.round(weatherData.main.feels_like);
    const humidity = weatherData.main.humidity;
    const windSpeed = Math.round(weatherData.wind.speed);
    const weatherMain = weatherData.weather[0].main.toLowerCase();
    const description = weatherData.weather[0].description;
    const cityName = weatherData.name;

    // 映射天气类型
    const weatherTypes = {
        'clear': 'clear',
        'clouds': 'clouds',
        'rain': 'rain',
        'snow': 'snow',
        'thunderstorm': 'thunderstorm',
        'drizzle': 'drizzle',
        'mist': 'mist',
        'fog': 'mist'
    };

    const weatherType = weatherTypes[weatherMain] || 'clear';
    const config = weatherConfig[weatherType];

    // 更新显示
    document.getElementById('weather-icon').textContent = config.icon;
    document.getElementById('temperature').textContent = `${temp}°C`;
    document.getElementById('weather-description').textContent = config.description;
    document.getElementById('location-info').textContent = cityName;
    document.getElementById('humidity').textContent = `${humidity}%`;
    document.getElementById('wind-speed').textContent = `${windSpeed} m/s`;
    document.getElementById('feels-like').textContent = `${feelsLike}°C`;

    // 更新配件
    updateAccessories(config.accessories);

    // 显示天气相关的台词
    const dialogue = getRandomDialogue(weatherType);
    showDialogue(dialogue);

    // 更新粒子效果
    updateParticles(weatherType);

    currentWeather = {
        data: weatherData,
        type: weatherType,
        config: config
    };
}

// 更新配件显示
function updateAccessories(accessories) {
    const container = document.getElementById('accessories');
    container.innerHTML = '';

    accessories.forEach(accessory => {
        const div = document.createElement('div');
        div.className = 'accessory-item';
        div.textContent = accessory;
        container.appendChild(div);
    });
}

// 更新粒子效果
function updateParticles(weatherType) {
    const container = document.getElementById('particles');
    container.innerHTML = '';

    if (weatherType === 'rain' || weatherType === 'snow') {
        const particleCount = weatherType === 'rain' ? 50 : 30;
        const particleColor = weatherType === 'rain' ? '#42a5f5' : '#ffffff';

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                left: ${Math.random() * 100}%;
                top: -10px;
                width: ${weatherType === 'rain' ? '2px' : '6px'};
                height: ${weatherType === 'rain' ? '15px' : '6px'};
                background: ${particleColor};
                animation: fall ${2 + Math.random() * 3}s linear infinite;
                animation-delay: ${Math.random() * 2}s;
                border-radius: ${weatherType === 'rain' ? '0' : '50%'};
            `;
            container.appendChild(particle);
        }
    }
}

// 搜索天气
async function searchWeather() {
    const cityInput = document.getElementById('city-input');
    const city = cityInput.value.trim();

    if (!city) {
        showDialogue('请输入城市名称');
        return;
    }

    document.getElementById('weather-description').textContent = '正在搜索天气...';

    const weatherData = await fetchWeatherData(city);
    if (weatherData) {
        updateWeatherDisplay(weatherData);
        showDialogue(`找到${city}的天气了！`);
    } else {
        showDialogue('获取天气失败，请重试');
        document.getElementById('weather-description').textContent = '获取天气失败';
    }
}

// 与宠物互动
function interactWithPet() {
    if (isSpeaking) return;

    isSpeaking = true;

    // 播放语音
    playRandomVoice();

    // 显示随机台词
    const weatherType = currentWeather ? currentWeather.type : 'default';
    const dialogue = getRandomDialogue(weatherType);
    showDialogue(dialogue);

    // 模型动画效果
    const canvas = document.getElementById('model-canvas');
    canvas.style.transform = 'scale(1.05)';
    setTimeout(() => {
        canvas.style.transform = 'scale(1)';
        isSpeaking = false;
    }, 500);
}

// 自动刷新天气
function startWeatherRefresh() {
    setInterval(async () => {
        console.log('自动刷新天气...');
        const weatherData = await fetchWeatherData();
        if (weatherData) {
            updateWeatherDisplay(weatherData);
        }
    }, 30 * 60 * 1000); // 30分钟
}

// 初始化
async function init() {
    console.log('正在初始化 Tomorin 桌面宠物...');

    // 获取初始天气
    const weatherData = await fetchWeatherData();
    if (weatherData) {
        updateWeatherDisplay(weatherData);
    } else {
        showDialogue('无法获取天气，请检查网络连接');
    }

    // 启动自动刷新
    startWeatherRefresh();

    console.log('初始化完成！');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 回车键搜索
document.getElementById('city-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});