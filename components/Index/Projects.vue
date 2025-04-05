<script setup lang="ts">
const projects = ref<Project[]>([
  {
    imageUrl: '/images/porto/kasway.jpg',
    name: 'Kasway Decentralized POS',
    type: 'Web3 / Full Stack',
    url: 'https://kasway.xyz',
  },
  {
    imageUrl: '/images/porto/altuzs.jpg',
    name: 'Altuzs Property Investment',
    type: 'Web2 / Landing / Admin',
    url: 'https://altuzs.id',
  },
  {
    imageUrl: '/images/porto/qazwa.jpg',
    name: 'Qazwa P2P Lending Syariah',
    type: 'Web2 / Landing / Admin',
    url: 'https://qazwa.id',
  },
  {
    imageUrl: '/images/porto/notalink.jpg',
    name: 'Notalink',
    type: 'Web2 / Landing',
    url: 'https://notalink.id',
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
