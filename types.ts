export interface HourlyForecast {
  time: string;
  temp: number;
  rainChance: number; // Percentage 0-100
  humidity: number;
  condition: 'Sunny' | 'Cloudy' | 'Rain' | 'Storm';
}

export interface DailyWeather {
  date: string; // YYYY-MM-DD
  dayName: string; // Monday, Tuesday
  dayNameTh: string; // จันทร์, อังคาร
  tempMax: number;
  tempMin: number;
  humidityAvg: number;
  windSpeed: number; // km/h
  uvIndex: number; // 0-11+
  rainChanceMax: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rain' | 'Heavy Rain';
  hourly: HourlyForecast[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface AILaundryResult {
  verdict: 'RECOMMENDED' | 'CAUTION' | 'AVOID'; // แนะนำ, เสี่ยง, เลี่ยง
  verdictTh: string;
  bestTimeWindow: string; // e.g., "09:00 - 14:00"
  dryingScore: number; // 0-100 (100 = dries fastest)
  reasoning: string[];
  tips: string;
}
