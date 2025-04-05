<script setup lang="ts">
defineProps<{ data: Project }>()
</script>

<template>
  <NuxtLink
    :to="data.url"
    rel="external"
    target="_blank"
    class="first:ml-6 last:mr-6 space-y-4 shrink-0"
  >
    <NuxtImg
      :src="data.imageUrl"
      :alt="data.name"
      height="439"
      class="rounded border dark:border-zinc-800 object-cover"
    />
    <div class="space-y-1">
      <div
        class="uppercase font-semibold text-zinc-600 dark:text-[#A5B0B6] text-sm tracking-wider"
      >
        {{ data.type }}
      </div>
      <div class="text-lg font-semibold">{{ data.name }}</div>
    </div>
  </NuxtLink>
</template>
