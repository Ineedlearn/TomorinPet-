import os
import httpx
import logging
from typing import Optional

logger = logging.getLogger(__name__)

OPENWEATHERMAP_API_KEY = os.environ.get("OPENWEATHERMAP_API_KEY", "")
OWM_BASE_URL = "https://api.openweathermap.org/data/2.5/weather"
IP_GEO_URL = "https://ipapi.co/json/"


async def get_location_by_ip(client_ip: Optional[str] = None) -> dict:
    """通过IP获取城市位置信息"""
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            url = IP_GEO_URL if not client_ip or client_ip in ("127.0.0.1", "::1") else f"https://ipapi.co/{client_ip}/json/"
            resp = await client.get(url)
            data = resp.json()
            return {
                "city": data.get("city", "Beijing"),
                "lat": data.get("latitude", 39.9042),
                "lon": data.get("longitude", 116.4074),
                "country": data.get("country_name", "China"),
            }
    except Exception as e:
        logger.warning(f"IP geolocation failed: {e}, using default Beijing")
        return {"city": "Beijing", "lat": 39.9042, "lon": 116.4074, "country": "China"}


async def get_weather_by_city(city: str) -> dict:
    """通过城市名获取天气"""
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(OWM_BASE_URL, params={
                "q": city,
                "appid": OPENWEATHERMAP_API_KEY,
                "units": "metric",
                "lang": "zh_cn",
            })
            if resp.status_code != 200:
                raise Exception(f"OWM API error: {resp.status_code} {resp.text}")
            return resp.json()
    except Exception as e:
        logger.error(f"Weather fetch by city failed: {e}")
        raise


async def get_weather_by_coords(lat: float, lon: float) -> dict:
    """通过经纬度获取天气"""
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(OWM_BASE_URL, params={
                "lat": lat,
                "lon": lon,
                "appid": OPENWEATHERMAP_API_KEY,
                "units": "metric",
                "lang": "zh_cn",
            })
            if resp.status_code != 200:
                raise Exception(f"OWM API error: {resp.status_code} {resp.text}")
            return resp.json()
    except Exception as e:
        logger.error(f"Weather fetch by coords failed: {e}")
        raise


def parse_weather_data(raw: dict) -> dict:
    """解析OWM原始数据为标准格式"""
    weather_main = raw.get("weather", [{}])[0].get("main", "Clear")
    weather_desc = raw.get("weather", [{}])[0].get("description", "晴天")
    temp = raw.get("main", {}).get("temp", 20)
    feels_like = raw.get("main", {}).get("feels_like", 20)
    humidity = raw.get("main", {}).get("humidity", 50)
    wind_speed = raw.get("wind", {}).get("speed", 0)
    city_name = raw.get("name", "未知城市")
    country = raw.get("sys", {}).get("country", "")

    # 判断天气类型
    weather_type = classify_weather(weather_main, temp, wind_speed)

    return {
        "city": city_name,
        "country": country,
        "temp": round(temp, 1),
        "feels_like": round(feels_like, 1),
        "humidity": humidity,
        "wind_speed": round(wind_speed, 1),
        "weather_main": weather_main,
        "weather_desc": weather_desc,
        "weather_type": weather_type,
        "icon": raw.get("weather", [{}])[0].get("icon", "01d"),
    }


def classify_weather(weather_main: str, temp: float, wind_speed: float) -> str:
    """将天气分类为前端可用的类型"""
    if temp >= 35:
        return "hot"
    if weather_main in ("Thunderstorm",):
        return "thunderstorm"
    if weather_main in ("Snow",):
        return "snow"
    if weather_main in ("Rain", "Drizzle"):
        return "rain"
    if weather_main in ("Mist", "Smoke", "Haze", "Dust", "Fog", "Sand", "Ash", "Squall", "Tornado"):
        return "mist"
    if wind_speed >= 10:
        return "windy"
    if weather_main in ("Clouds",):
        return "cloudy"
    return "clear"