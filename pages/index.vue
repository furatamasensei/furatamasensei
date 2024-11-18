<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: 'en',
  },
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico',
    },
  ],
})

useSeoMeta({
  title: 'Donny Pratama',
  description:
    'Donny is a Frontend Developer based in Indonesia. He has been working on various projects, from landing pages to web applications.',
  ogImage: '/images/abstract-2.png',
  ogUrl: 'https://furatamasensei.vercel.app',
  ogType: 'website',
  ogSiteName: 'Donny Pratama',
  ogTitle: 'Donny Pratama',
  ogDescription:
    'Donny is a Frontend Developer based in Indonesia. He has been working on various projects, from landing pages to web applications.',
  twitterCard: 'summary_large_image',
  twitterSite: '@donnypratama_id',
  twitterTitle: 'Donny Pratama',
  twitterDescription:
    'Donny is a Frontend Developer based in Indonesia. He has been working on various projects, from landing pages to web applications.',
  twitterImage: '/images/abstract-2.png',
})
</script>

<template>
  <IndexHero />
  <IndexProjects />
  <IndexCapabilities />
  <NuxtImg
    src="/images/abstract-2.png"
    alt="decoration"
    width="1280"
    height="240"
    class="object-cover object-center w-full"
  />
  <IndexGetResume />
</template>
