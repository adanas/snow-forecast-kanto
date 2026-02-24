import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  Snowflake,
  CloudLightning,
  type LucideIcon
} from 'lucide-vue-next';

export interface WeatherInfo {
  description: string;
  icon: LucideIcon;
  color: string; // Tailwind class component for icon color
}

export const getWeatherInfo = (code: number): WeatherInfo => {
  switch (code) {
    case 0:
      return { description: '快晴', icon: Sun, color: 'text-orange-500' };
    case 1:
      return { description: '晴れ', icon: Sun, color: 'text-orange-400' };
    case 2:
      return { description: '晴れ時々曇り', icon: CloudSun, color: 'text-yellow-400' };
    case 3:
      return { description: '曇り', icon: Cloud, color: 'text-gray-400' };
    case 45:
    case 48:
      return { description: '霧', icon: CloudFog, color: 'text-gray-500' };
    case 51:
    case 53:
    case 55:
      return { description: '霧雨', icon: CloudDrizzle, color: 'text-blue-300' };
    case 56:
    case 57:
      return { description: '着氷性の霧雨', icon: CloudDrizzle, color: 'text-cyan-300' };
    case 61:
    case 63:
    case 65:
      return { description: '雨', icon: CloudRain, color: 'text-blue-500' };
    case 66:
    case 67:
      return { description: '着氷性の雨', icon: CloudRain, color: 'text-cyan-500' };
    case 71:
    case 73:
    case 75:
      return { description: '雪', icon: Snowflake, color: 'text-sky-200' };
    case 77:
      return { description: 'あられ', icon: Snowflake, color: 'text-sky-300' };
    case 80:
    case 81:
    case 82:
      return { description: 'にわか雨', icon: CloudRain, color: 'text-blue-600' };
    case 85:
    case 86:
      return { description: 'にわか雪', icon: Snowflake, color: 'text-sky-400' };
    case 95:
      return { description: '雷雨', icon: CloudLightning, color: 'text-purple-500' };
    case 96:
    case 99:
      return { description: '雷雨（雹）', icon: CloudLightning, color: 'text-purple-600' };
    default:
      return { description: '不明', icon: Cloud, color: 'text-gray-400' };
  }
};
