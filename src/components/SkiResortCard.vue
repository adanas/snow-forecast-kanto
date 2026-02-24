<script setup lang="ts">
import { computed } from 'vue';
import { type SkiResort } from '../data/resorts';
import { type WeatherData } from '../api/weather';
import { getWeatherInfo } from '../utils/weatherCodes';
import { MapPin, Droplets, Snowflake, Ruler } from 'lucide-vue-next';

interface Props {
  resort: SkiResort;
  weather?: WeatherData[];
  loading?: boolean;
}

const props = defineProps<Props>();

const todayWeather = computed(() => props.weather?.[0]);
const todayInfo = computed(() => {
  if (!todayWeather.value) return null;
  return getWeatherInfo(todayWeather.value.weatherCode);
});

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('ja-JP', { month: 'short', day: 'numeric', weekday: 'short' }).format(date);
};
const getScreenshotUrl = (url: string) => {
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=640`;
};
</script>

<template>
  <a :href="resort.url" target="_blank" rel="noopener noreferrer" class="block group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-blue-900/20">
    <!-- Image/Map Placeholder -->
    <div class="h-32 bg-gray-900 overflow-hidden relative">
      <img 
        :src="getScreenshotUrl(resort.url)" 
        :alt="resort.name"
        class="w-full h-full object-cover object-top opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
      
      <div class="absolute bottom-0 left-0 p-4 w-full">
        <div class="flex items-center gap-1 text-xs text-gray-300 mb-1">
          <MapPin :size="12" />
          <span>{{ resort.prefecture }}</span>
        </div>
        <h3 class="text-lg font-bold text-white group-hover:text-blue-300 transition-colors drop-shadow-md">
          {{ resort.name }}
        </h3>
      </div>
    </div>

    <!-- Weather Content -->
    <div class="p-4">
      <div v-if="loading" class="animate-pulse flex flex-col gap-3">
        <div class="h-8 bg-gray-700 rounded w-1/2"></div>
        <div class="h-4 bg-gray-700 rounded w-3/4"></div>
      </div>

      <div v-else-if="todayWeather && todayInfo" class="flex flex-col gap-4">
        <!-- Main Weather Display -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <component :is="todayInfo.icon" :class="`w-10 h-10 ${todayInfo.color}`" />
            <div>
              <p class="text-sm text-gray-400">{{ formatDate(todayWeather.time) }}</p>
              <p class="font-bold text-white">{{ todayInfo.description }}</p>
            </div>
          </div>
          <div class="text-right">
            <div class="text-2xl font-bold flex items-center justify-end gap-1">
              <span class="text-red-400">{{ todayWeather.temperatureMax }}°</span>
              <span class="text-gray-500 text-sm">/</span>
              <span class="text-blue-400">{{ todayWeather.temperatureMin }}°</span>
            </div>
            <div class="text-xs text-blue-300 flex flex-col items-end gap-1 mt-2">
              <div class="flex items-center gap-3">
                <div class="flex items-center gap-1" title="降水確率">
                  <Droplets :size="12" />
                  <span>{{ todayWeather.precipitationProbability }}%</span>
                </div>
                <div class="flex items-center gap-1 text-white" title="積雪量">
                  <Ruler :size="12" />
                  <span>{{ todayWeather.snowDepth }}cm</span>
                </div>
              </div>
              <div v-if="todayWeather.snowfallSum > 0" class="flex items-center gap-1 text-white" title="予想降雪量">
                <Snowflake :size="12" />
                <span>+{{ todayWeather.snowfallSum }}cm</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Weekly Forecast (Next 2 Days) -->
        <div class="grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
          <div v-for="day in weather?.slice(1, 3)" :key="day.time" class="text-center p-2 rounded-lg bg-black/20">
            <p class="text-xs text-gray-400 mb-1">{{ formatDate(day.time) }}</p>
            <div class="flex justify-center mb-1">
               <component :is="getWeatherInfo(day.weatherCode).icon" :class="`w-6 h-6 ${getWeatherInfo(day.weatherCode).color}`" />
            </div>
            <div class="text-xs font-medium">
              <span class="text-white">{{ day.temperatureMax }}°</span>
              <span class="text-gray-500 mx-0.5">/</span>
              <span class="text-gray-400">{{ day.temperatureMin }}°</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-6 text-gray-500 text-sm">
        天気情報を取得できません
      </div>
    </div>
  </a>
</template>
