<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Header from './components/Header.vue';
import SkiResortCard from './components/SkiResortCard.vue';
import { RESORTS } from './data/resorts';
import { fetchWeather, type WeatherData } from './api/weather';

const weatherData = ref<Record<string, WeatherData[]>>({});
const loadingState = ref<Record<string, boolean>>({});

const loadWeatherData = async () => {
  for (const resort of RESORTS) {
    loadingState.value[resort.id] = true;
    try {
      const data = await fetchWeather(resort.latitude, resort.longitude);
      weatherData.value[resort.id] = data;
    } catch (error) {
      console.error(`Failed to load weather for ${resort.name}`, error);
    } finally {
      loadingState.value[resort.id] = false;
    }
  }
};

onMounted(() => {
  loadWeatherData();
});
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-gray-100 font-sans selection:bg-blue-500/30">
    <!-- Background Gradient -->
    <div class="fixed inset-0 z-0 pointer-events-none">
      <div class="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
      <div class="absolute bottom-0 right-0 w-1/2 h-96 bg-gradient-to-t from-purple-900/10 to-transparent rounded-full blur-3xl"></div>
    </div>

    <Header />

    <main class="container mx-auto px-4 py-8 relative z-10">
      <div class="mb-8">
        <h2 class="text-2xl font-bold mb-2">関東・甲信越のスキー場</h2>
        <p class="text-gray-400">主要スキー場の天気予報を一括チェック</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <SkiResortCard
          v-for="resort in RESORTS"
          :key="resort.id"
          :resort="resort"
          :weather="weatherData[resort.id]"
          :loading="loadingState[resort.id]"
        />
      </div>
    </main>

    <footer class="border-t border-white/10 py-8 text-center text-gray-500 text-sm relative z-10 bg-black/20 mt-12">
      <div class="container mx-auto px-4">
        <p>&copy; 2026 Snow Forecast Kanto. Powered by Open-Meteo.</p>
      </div>
    </footer>
  </div>
</template>

<style>
/* Global scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #1a1a1a;
}
::-webkit-scrollbar-thumb {
  background: #333;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #444;
}
</style>
