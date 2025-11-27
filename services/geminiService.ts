import { GoogleGenAI } from "@google/genai";
import { DailyWeather, AILaundryResult } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeLaundryWeather = async (weather: DailyWeather): Promise<AILaundryResult> => {
  try {
    const prompt = `
      Analyze laundry suitability for: ${weather.date} (${weather.dayName}).
      Location: Samet, Chonburi.
      
      Forecast Summary:
      - Condition: ${weather.condition}
      - Max Rain Chance: ${weather.rainChanceMax}%
      - Avg Humidity: ${weather.humidityAvg}%
      - Wind Speed: ${weather.windSpeed} km/h
      - UV Index: ${weather.uvIndex}
      
      Hourly Data (6AM - 6PM):
      ${JSON.stringify(weather.hourly.map(h => `${h.time}: Rain ${h.rainChance}%, Hum ${h.humidity}%`), null, 2)}
      
      Provide recommendation in JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    const result: AILaundryResult = JSON.parse(text);
    return result;

  } catch (error) {
    console.error("Gemini Weather Analysis Error:", error);
    // Return a fallback error object to prevent app crash
    return {
      verdict: 'CAUTION',
      verdictTh: 'ระบบขัดข้อง โปรดตัดสินใจด้วยตนเอง',
      bestTimeWindow: '-',
      dryingScore: 50,
      reasoning: ['ไม่สามารถเชื่อมต่อ AI ได้ในขณะนี้', 'โปรดตรวจสอบอินเทอร์เน็ตหรือโควต้า API'],
      tips: 'โปรดดูพยากรณ์อากาศประกอบ'
    };
  }
};