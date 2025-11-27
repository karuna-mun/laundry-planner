import React, { useState } from 'react';
import { CHONBURI_FORECAST } from './constants';
import DaySelector from './components/DaySelector';
import RainChart from './components/RainChart';
import WeatherMetrics from './components/WeatherMetrics';
import LaundryAdvisor from './components/LaundryAdvisor';

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(CHONBURI_FORECAST[0].date);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const selectedWeather = CHONBURI_FORECAST.find(d => d.date === selectedDate) || CHONBURI_FORECAST[0];

  return (
    <div className="flex h-screen bg-sky-50 text-slate-800 overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Responsive */}
      <div className={`fixed inset-y-0 left-0 z-30 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out shadow-xl md:shadow-none`}>
        <DaySelector 
          forecast={CHONBURI_FORECAST} 
          selectedDate={selectedDate}
          onSelectDate={(date) => {
            setSelectedDate(date);
            setSidebarOpen(false);
          }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        {/* Header */}
        <header className="h-16 border-b border-white bg-white/80 backdrop-blur-md flex items-center px-4 md:px-8 justify-between shrink-0 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden text-slate-500 hover:text-sky-600 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <div>
               <h1 className="text-xl font-bold text-sky-900 flex items-center gap-2">
                <span className="text-2xl">🧺</span>
                Chonburi Laundry Planner
               </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <div className="text-right hidden sm:block">
               <div className="text-xs text-slate-400">Location</div>
               <div className="text-sm font-semibold text-sky-600 flex items-center gap-1 justify-end">
                 📍 เสม็ด, ชลบุรี
               </div>
             </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth bg-slate-50/50">
          <div className="max-w-5xl mx-auto space-y-8">
            
            {/* Top Section: Header & Chart */}
            <div className="grid lg:grid-cols-12 gap-8">
              {/* Left Info Column */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <h2 className="text-3xl font-bold text-slate-800 mb-1">{selectedWeather.dayNameTh}</h2>
                  <p className="text-slate-400 text-sm mb-6">{selectedWeather.date}</p>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-6xl">{selectedWeather.condition.includes('Rain') ? '🌧️' : selectedWeather.condition.includes('Cloud') ? '⛅' : '☀️'}</span>
                    <div>
                        <div className="text-4xl font-black text-slate-800">{selectedWeather.tempMax}°</div>
                        <div className="text-slate-500 font-medium">{selectedWeather.condition}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                      <span className="text-slate-500 font-medium">โอกาสฝนตก</span>
                      <span className={`font-bold ${selectedWeather.rainChanceMax > 30 ? 'text-blue-600' : 'text-slate-700'}`}>{selectedWeather.rainChanceMax}%</span>
                    </div>
                  </div>
                </div>

                <WeatherMetrics weather={selectedWeather} />
              </div>

              {/* Right Chart Column */}
              <div className="lg:col-span-8 space-y-8">
                <LaundryAdvisor weather={selectedWeather} />
                <RainChart data={selectedWeather.hourly} />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
