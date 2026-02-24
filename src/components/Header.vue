<script setup lang="ts">
import { Snowflake } from 'lucide-vue-next';
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b border-white/10 bg-black/20 backdrop-blur-md shadow-sm">
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="p-2 bg-blue-600 rounded-lg text-white">
          <Snowflake :size="24" />
        </div>
        <h1 class="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          関東スキー場天気
        </h1>
      </div>
      
      <nav class="hidden md:flex gap-6 text-sm font-medium text-gray-300">
        <a href="#" class="hover:text-white transition-colors">ホーム</a>
        <a href="#" class="hover:text-white transition-colors">お気に入り</a>
        <a href="#" class="hover:text-white transition-colors">設定</a>
      </nav>
    </div>
  </header>
</template>
