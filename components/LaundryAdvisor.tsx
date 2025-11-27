import React from 'react';
import { AnalysisStatus, AILaundryResult, DailyWeather } from '../types';
import { analyzeLaundryWeather } from '../services/geminiService';

interface LaundryAdvisorProps {
  weather: DailyWeather;
}

const LaundryAdvisor: React.FC<LaundryAdvisorProps> = ({ weather }) => {
  const [status, setStatus] = React.useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = React.useState<AILaundryResult | null>(null);

  React.useEffect(() => {
    // Auto analyze on day change
    handleAnalyze();
  }, [weather.date]);

  const handleAnalyze = async () => {
    setStatus(AnalysisStatus.LOADING);
    try {
      const analysis = await analyzeLaundryWeather(weather);
      setResult(analysis);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(AnalysisStatus.ERROR);
    }
  };

  if (status === AnalysisStatus.LOADING || status === AnalysisStatus.IDLE) {
    return (
      <div className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center min-h-[250px] shadow-sm border border-slate-100 animate-pulse">
        <div className="w-12 h-12 border-4 border-sky-400 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-600 font-medium">AI กำลังคำนวณความชื้นและโอกาสฝน...</p>
        <p className="text-slate-400 text-sm mt-2">กำลังหาช่วงเวลาตากผ้าที่ดีที่สุดสำหรับคุณ</p>
      </div>
    );
  }

  if (result) {
    const isRecommended = result.verdict === 'RECOMMENDED';
    const isAvoid = result.verdict === 'AVOID';
    
    const bgColor = isRecommended ? 'bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200' : 
                   isAvoid ? 'bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200' : 
                   'bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200';
    
    const textColor = isRecommended ? 'text-emerald-700' : isAvoid ? 'text-rose-700' : 'text-amber-700';
    const icon = isRecommended ? '👕' : isAvoid ? '☔' : '☁️';

    return (
      <div className="space-y-6 animate-fade-in">
        <div className={`rounded-3xl p-8 border ${bgColor} relative overflow-hidden shadow-sm`}>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">คำแนะนำจาก AI</h3>
                <div className={`text-3xl md:text-4xl font-black ${textColor} leading-tight`}>
                  {result.verdictTh}
                </div>
              </div>
              <div className="text-6xl filter drop-shadow-sm transform rotate-12">{icon}</div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 inline-flex items-center gap-4 border border-white/50 mb-6">
               <div>
                 <div className="text-xs text-slate-500 font-semibold uppercase">เวลาตากที่ดีที่สุด</div>
                 <div className="text-lg font-bold text-slate-800">{result.bestTimeWindow}</div>
               </div>
               <div className="h-8 w-px bg-slate-300"></div>
               <div>
                 <div className="text-xs text-slate-500 font-semibold uppercase">คะแนนการแห้ง</div>
                 <div className="text-lg font-bold text-slate-800">{result.dryingScore}/100</div>
               </div>
            </div>

            <div className="text-slate-700 font-medium bg-white/40 p-4 rounded-xl">
               💡 Tips: {result.tips}
            </div>
          </div>
          
          {/* Decorative background circle */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h4 className="text-slate-800 font-bold mb-4 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-600 p-1 rounded">ℹ️</span>
            เหตุผลประกอบการวิเคราะห์
          </h4>
          <ul className="space-y-3">
            {result.reasoning.map((point, idx) => (
              <li key={idx} className="text-slate-600 text-sm flex items-start gap-3">
                <span className="text-sky-400 mt-1 font-bold">•</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return null;
};

export default LaundryAdvisor;
