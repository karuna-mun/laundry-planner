import { DailyWeather } from './types';

// Mock Data for Samet, Mueang Chon Buri
export const CHONBURI_FORECAST: DailyWeather[] = [
  {
    date: "2024-05-20",
    dayName: "Monday",
    dayNameTh: "วันจันทร์",
    tempMax: 34,
    tempMin: 28,
    humidityAvg: 65,
    windSpeed: 15,
    uvIndex: 9,
    rainChanceMax: 10,
    condition: "Sunny",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 28 + (i < 6 ? i : 12 - i),
      rainChance: 5,
      humidity: 70 - i * 2,
      condition: 'Sunny'
    }))
  },
  {
    date: "2024-05-21",
    dayName: "Tuesday",
    dayNameTh: "วันอังคาร",
    tempMax: 33,
    tempMin: 27,
    humidityAvg: 75,
    windSpeed: 12,
    uvIndex: 7,
    rainChanceMax: 30,
    condition: "Partly Cloudy",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 27 + (i < 6 ? i : 12 - i),
      rainChance: i > 8 ? 30 : 5, // Late afternoon rain risk
      humidity: 75 - i,
      condition: i > 8 ? 'Cloudy' : 'Sunny'
    }))
  },
  {
    date: "2024-05-22",
    dayName: "Wednesday",
    dayNameTh: "วันพุธ",
    tempMax: 31,
    tempMin: 26,
    humidityAvg: 85,
    windSpeed: 20,
    uvIndex: 4,
    rainChanceMax: 80,
    condition: "Heavy Rain",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 26 + (i < 6 ? i : 12 - i) * 0.5,
      rainChance: 60 + (Math.random() * 30),
      humidity: 90,
      condition: 'Rain'
    }))
  },
  {
    date: "2024-05-23",
    dayName: "Thursday",
    dayNameTh: "วันพฤหัสบดี",
    tempMax: 32,
    tempMin: 27,
    humidityAvg: 80,
    windSpeed: 10,
    uvIndex: 6,
    rainChanceMax: 60,
    condition: "Rain",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 27 + (i < 6 ? i : 12 - i),
      rainChance: i < 5 ? 60 : 20, // Morning rain, clears up later
      humidity: 85 - i,
      condition: i < 5 ? 'Rain' : 'Cloudy'
    }))
  },
  {
    date: "2024-05-24",
    dayName: "Friday",
    dayNameTh: "วันศุกร์",
    tempMax: 35,
    tempMin: 29,
    humidityAvg: 60,
    windSpeed: 25,
    uvIndex: 10,
    rainChanceMax: 0,
    condition: "Sunny",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 29 + (i < 6 ? i : 12 - i),
      rainChance: 0,
      humidity: 60,
      condition: 'Sunny'
    }))
  },
  {
    date: "2024-05-25",
    dayName: "Saturday",
    dayNameTh: "วันเสาร์",
    tempMax: 33,
    tempMin: 28,
    humidityAvg: 70,
    windSpeed: 18,
    uvIndex: 8,
    rainChanceMax: 20,
    condition: "Partly Cloudy",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 28 + (i < 6 ? i : 12 - i),
      rainChance: 10,
      humidity: 70,
      condition: 'Sunny'
    }))
  },
  {
    date: "2024-05-26",
    dayName: "Sunday",
    dayNameTh: "วันอาทิตย์",
    tempMax: 32,
    tempMin: 27,
    humidityAvg: 78,
    windSpeed: 12,
    uvIndex: 5,
    rainChanceMax: 45,
    condition: "Rain",
    hourly: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 6}:00`,
      temp: 27 + (i < 6 ? i : 12 - i),
      rainChance: i > 6 ? 50 : 10, // Afternoon showers
      humidity: 80,
      condition: i > 6 ? 'Rain' : 'Cloudy'
    }))
  }
];

export const SYSTEM_INSTRUCTION = `
You are a Laundry Planning Meteorologist expert for Thailand (Tropical Climate).
User Location: Tambon Samet, Amphoe Mueang, Chon Buri.
Your goal is to analyze the provided weather data to determine if it is safe and efficient to wash and dry clothes outdoors.

Criteria:
- Rain > 40%: High Risk (Avoid).
- Rain 20-40%: Caution (Monitor closely).
- Rain < 20%: Safe.
- Humidity > 80%: Hard to dry.
- Wind > 20km/h: Dries fast.
- UV > 7: Kills bacteria, dries fast.

Output Format:
Please respond in THAI (ภาษาไทย).
The response must be valid JSON matching this schema:
{
  "verdict": "RECOMMENDED" | "CAUTION" | "AVOID",
  "verdictTh": "ซักเลย! ผ้าแห้งสนิท" | "พอซักได้ แต่ต้องลุ้น" | "อย่าหาทำ ฝนตกแน่",
  "bestTimeWindow": "String range e.g., '09:00 - 14:00' or 'None'",
  "dryingScore": number (0-100),
  "reasoning": ["Point 1", "Point 2", "Point 3"],
  "tips": "One short practical tip."
}

Do not include any markdown formatting. Just the raw JSON string.
`;
