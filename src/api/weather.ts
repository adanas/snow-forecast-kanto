export interface WeatherData {
  time: string;
  weatherCode: number;
  temperatureMax: number;
  temperatureMin: number;
  precipitationProbability: number;
  snowfallSum: number;
  snowDepth: number;
}

export interface SkiResortWeather {
  resortId: string;
  current: WeatherData;
  daily: WeatherData[]; // Today + next 2 days
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
): Promise<WeatherData[]> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum&hourly=snow_depth&timezone=Asia%2FTokyo&forecast_days=3`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }
    const data = await response.json();

    return data.daily.time.map((time: string, index: number) => {
      // Get max snow depth for the day from hourly data (24 hours per day)
      const startHour = index * 24;
      const endHour = startHour + 24;
      const dailySnowDepth = data.hourly.snow_depth.slice(startHour, endHour);
      const maxSnowDepth = Math.max(...dailySnowDepth);

      return {
        time,
        weatherCode: data.daily.weather_code[index],
        temperatureMax: data.daily.temperature_2m_max[index],
        temperatureMin: data.daily.temperature_2m_min[index],
        precipitationProbability:
          data.daily.precipitation_probability_max[index],
        snowfallSum: data.daily.snowfall_sum[index],
        snowDepth: Math.round(maxSnowDepth * 100), // Convert meters to cm
      };
    });
  } catch (error) {
    console.error("Error fetching weather:", error);
    return [];
  }
}
