import React from 'react';
import { DailyWeather } from '../types';

interface WeatherMetricsProps {
  weather: DailyWeather;
}

const MetricCard: React.FC<{ label: string; value: string; subtext: string; icon: string; color: string }> = ({ label, value, subtext, icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start justify-between">
    <div>
      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">{label}</div>
      <div className="text-2xl font-bold text-slate-800">{value}</div>
      <div className={`text-xs font-medium mt-1 ${color}`}>{subtext}</div>
    </div>
    <div className="text-2xl">{icon}</div>
  </div>
);

const WeatherMetrics: React.FC<WeatherMetricsProps> = ({ weather }) => {
  // Helper to determine status color
  const getHumidityColor = (h: number) => h > 75 ? 'text-orange-500' : 'text-emerald-500';
  const getWindColor = (w: number) => w > 15 ? 'text-emerald-500' : 'text-slate-400';
  const getUVColor = (uv: number) => uv > 7 ? 'text-emerald-500' : 'text-yellow-500';

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <MetricCard 
        label="ความชื้นเฉลี่ย" 
        value={`${weather.humidityAvg}%`} 
        subtext={weather.humidityAvg > 75 ? "แห้งยาก" : "แห้งไว"}
        icon="💧"
        color={getHumidityColor(weather.humidityAvg)}
      />
      <MetricCard 
        label="แรงลม" 
        value={`${weather.windSpeed} km/h`} 
        subtext={weather.windSpeed > 15 ? "ลมพัดแรงดี" : "ลมนิ่ง"}
        icon="💨"
        color={getWindColor(weather.windSpeed)}
      />
      <MetricCard 
        label="UV Index" 
        value={`${weather.uvIndex}`} 
        subtext={weather.uvIndex > 7 ? "ฆ่าเชื้อโรคดีเยี่ยม" : "แดดอ่อน"}
        icon="☀️"
        color={getUVColor(weather.uvIndex)}
      />
      <MetricCard 
        label="อุณหภูมิสูงสุด" 
        value={`${weather.tempMax}°C`} 
        subtext={`ต่ำสุด ${weather.tempMin}°C`}
        icon="🌡️"
        color="text-slate-500"
      />
    </div>
  );
};

export default WeatherMetrics;
