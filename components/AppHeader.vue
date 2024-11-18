<script setup lang="ts">
const { y } = useWindowScroll()
</script>

<template>
  <div
    class="fixed top-0 inset-x-0 z-50 transition-all duration-300 transform-gpu border-b border-transparent"
    :class="{
      'bg-white/20 dark:bg-zinc-900/20 !backdrop-blur-xl border-white/20 dark:border-zinc-800':
        y > 10,
    }"
  >
    <div
      class="p-10 flex items-center justify-between transition-all duration-300 lg:px-24"
      :class="{ 'p-6': y > 10 }"
    >
      <Logo class="transition-all duration-300" :class="{ 'h-10': y > 10 }" />
      <!-- <UIcon class="text-4xl text-white" name="i-heroicons-bars-2" /> -->
    </div>
  </div>
</template>
