import React from 'react';
import { DailyWeather } from '../types';

interface DaySelectorProps {
  forecast: DailyWeather[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

const DaySelector: React.FC<DaySelectorProps> = ({ forecast, selectedDate, onSelectDate }) => {
  
  // Helper function to generate recommendation based on weather data
  const getDailyAdvice = (day: DailyWeather, index: number, allDays: DailyWeather[]) => {
    let status: 'GOOD' | 'OK' | 'BAD' = 'GOOD';
    let label = '';
    let subLabel = '';
    let icon = '';
    let colorClass = '';
    let bgClass = '';

    // Logic for recommendation
    if (day.rainChanceMax >= 50) {
      status = 'BAD';
      icon = '☔';
      colorClass = 'text-rose-600';
      bgClass = 'bg-rose-50 border-rose-100';
      
      // Find the next good day
      const nextGoodDay = allDays.slice(index + 1).find(d => d.rainChanceMax < 30);
      if (nextGoodDay) {
        label = 'ไม่ควรซัก';
        subLabel = `รอ${nextGoodDay.dayNameTh}ดีกว่า`;
      } else {
        label = 'อย่าหาทำ';
        subLabel = 'ฝนตกหนักทั้งวัน';
      }

    } else if (day.rainChanceMax >= 20 || day.humidityAvg > 80) {
      status = 'OK';
      icon = '🌤️'; // Sun behind cloud
      label = 'พอซักได้';
      subLabel = 'ลุ้นแห้งช่วง 10:00-13:00';
      colorClass = 'text-amber-600';
      bgClass = 'bg-amber-50 border-amber-100';
      
      if (day.humidityAvg > 80) subLabel = 'แห้งยากหน่อย';

    } else {
      status = 'GOOD';
      icon = '👕✨'; // T-shirt + sparkles
      label = 'ซักผ้าได้เลย!';
      
      // Generate safe time window based on hourly data (simplified logic)
      const startHour = 7;
      const endHour = day.hourly.find(h => h.rainChance > 20 && parseInt(h.time) > 12) ? '13:00' : '17:00';
      
      subLabel = `ปลอดภัย ${startHour}:00 - ${endHour}`;
      colorClass = 'text-emerald-600';
      bgClass = 'bg-emerald-50 border-emerald-100';
    }

    return { status, label, subLabel, icon, colorClass, bgClass };
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-full md:w-80 overflow-y-auto">
      <div className="p-6 border-b border-slate-100 bg-sky-50 sticky top-0 z-10">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          📅 พยากรณ์ 7 วัน
        </h2>
        <p className="text-xs text-slate-500 mt-1">วางแผนซักผ้าล่วงหน้า (เสม็ด, ชลบุรี)</p>
      </div>
      <div className="divide-y divide-slate-100">
        {forecast.map((day, index) => {
          const isSelected = day.date === selectedDate;
          const advice = getDailyAdvice(day, index, forecast);
          
          return (
            <button
              key={day.date}
              onClick={() => onSelectDate(day.date)}
              className={`w-full p-4 text-left transition-all hover:bg-slate-50 relative ${
                isSelected ? 'bg-sky-50' : ''
              }`}
            >
              {isSelected && (
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-sky-500 rounded-r-full"></div>
              )}
              
              <div className="flex justify-between items-start mb-2 pl-2">
                <div>
                  <div className="font-bold text-slate-800 text-lg">{day.dayNameTh}</div>
                  <div className="text-xs text-slate-400">{day.date}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-900 font-bold">{day.tempMax}°</div>
                  <div className="text-xs text-slate-500">ฝน {day.rainChanceMax}%</div>
                </div>
              </div>

              {/* Recommendation Card inside list */}
              <div className={`ml-2 p-2 rounded-xl border flex items-center gap-3 ${advice.bgClass}`}>
                <div className="text-2xl shrink-0 filter drop-shadow-sm">
                  {advice.icon}
                </div>
                <div className="min-w-0">
                  <div className={`text-sm font-bold ${advice.colorClass}`}>
                    {advice.label}
                  </div>
                  <div className={`text-xs truncate ${advice.colorClass} opacity-80`}>
                    {advice.subLabel}
                  </div>
                </div>
              </div>
              
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DaySelector;