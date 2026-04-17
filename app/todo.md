# 桌面企鹅小助手 - 天气联动功能开发计划

## Design Guidelines

### Design References
- 可爱像素风 + 现代毛玻璃卡片风格
- 参考：Tamagotchi 宠物游戏 + 现代 Dashboard UI

### Color Palette
- Primary BG: #0f172a (深夜蓝 - 主背景)
- Secondary BG: #1e293b (深蓝灰 - 卡片背景)
- Glass Card: rgba(255,255,255,0.08) (毛玻璃效果)
- Accent Blue: #38bdf8 (天蓝 - 晴天主色)
- Accent Purple: #a78bfa (紫色 - 夜晚/多云)
- Accent Yellow: #fbbf24 (金黄 - 高温/太阳)
- Accent Cyan: #67e8f9 (冰蓝 - 雪天)
- Accent Green: #4ade80 (清新绿 - 雨后)
- Text Primary: #f1f5f9
- Text Secondary: #94a3b8

### Typography
- Font: 'ZCOOL XiaoWei', 'Noto Sans SC', sans-serif (中文友好)
- Heading: font-weight 700, 24px
- Body: font-weight 400, 14px
- Penguin Speech: font-weight 500, 16px, italic

### Key Component Styles
- 企鹅容器: 圆形毛玻璃卡片，阴影发光效果
- 天气卡片: 渐变背景，根据天气类型变色
- 配件叠加: CSS absolute positioning，动画过渡
- 心情条: 渐变进度条，emoji 指示器

### Weather Theme Colors
- 晴天 (Clear): #fbbf24 → #f97316 gradient
- 多云 (Clouds): #94a3b8 → #64748b gradient
- 雨天 (Rain): #38bdf8 → #0ea5e9 gradient
- 雪天 (Snow): #e0f2fe → #bae6fd gradient
- 雷暴 (Thunderstorm): #7c3aed → #4c1d95 gradient
- 大风 (Wind): #a3e635 → #65a30d gradient
- 高温 (Hot >35°C): #ef4444 → #dc2626 gradient
- 雾霾 (Mist/Haze): #d1d5db → #9ca3af gradient

---

## Development Tasks

### Backend
1. `backend/routers/weather.py` - 天气API代理路由，调用OpenWeatherMap，返回天气数据
2. `backend/services/weather_service.py` - 天气服务逻辑，IP定位+天气查询

### Frontend
3. `src/pages/Index.tsx` - 主页面，整合所有组件
4. `src/components/PenguinAssistant.tsx` - 企鹅主体组件（图片+动画+配件叠加）
5. `src/components/WeatherPanel.tsx` - 天气信息展示面板
6. `src/components/WeatherAccessories.tsx` - 企鹅天气配件（雨伞/太阳镜/围巾/帽子等SVG）
7. `src/hooks/useWeather.ts` - 天气数据获取Hook（调用后端API，30分钟自动刷新）
8. `src/lib/weatherConfig.ts` - 天气配置：状态分类、台词、心情值、配件映射