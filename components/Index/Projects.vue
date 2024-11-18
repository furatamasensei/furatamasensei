<script setup lang="ts">
const projects = ref<Project[]>([
  {
    imageUrl: '/images/porto/altuzs.png',
    name: 'Altuzs Property Investment',
    type: 'Landing Page',
    url: 'https://altuzs.id',
  },
  {
    imageUrl: '/images/porto/qazwa.png',
    name: 'Qazwa P2P Lending Syariah',
    type: 'Landing Page',
    url: 'https://qazwa.id',
  },
  {
    imageUrl: '/images/porto/notalink.png',
    name: 'Notalink',
    type: 'Landing Page',
    url: 'https://notalink.id',
  },
  {
    imageUrl: '/images/porto/siperlu.png',
    name: 'Sistem Pemantauan Perilaku - OJK',
    type: 'Admin Site',
    url: 'https://siperlu.ojk.go.id',
  },
  {
    imageUrl: '/images/porto/simbg.png',
    name: 'Sistem Informasi Manajemen Bangunan Gedung - PUPR',
    type: 'Landing Page +  Admin Site',
    url: 'http://simbg.dayagagas.id',
  },
])
</script>

<template>
  <div class="py-10 lg:py-20">
    <UContainer class="p-10">
      <div class="space-y-4">
        <div class="text-4xl font-semibold lg:text-5xl">Recent Works</div>
        <div class="font-semibold text-zinc-600 dark:text-[#A5B0B6] lg:text-xl">
          Take a closer look at the projects that showcase my skills.
        </div>
      </div>
    </UContainer>
    <div class="flex space-x-8 overflow-x-scroll pb-4 px-4 lg:px-20">
      <ProjectCard
        v-for="project in projects"
        :key="project.name"
        :data="project"
      />
    </div>
  </div>
</template>
