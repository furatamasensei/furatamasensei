<script setup lang="ts">
const downloadResume = () => {
  const link = document.createElement('a')
  link.href = '/DKP_RESUME.pdf'
  link.download = 'DKP_RESUME.pdf'
  link.click()
}
</script>

<template>
  <UContainer class="p-10 lg:py-52">
    <div class="space-y-4 text-center lg:space-y-8">
      <div class="text-4xl font-semibold lg:text-7xl">Not Enough?</div>
      <div class="font-semibold text-zinc-600 dark:text-[#A5B0B6] lg:text-xl">
        Click this button to grab my resume.
      </div>
      <UButton
        color="black"
        variant="solid"
        size="xl"
        class="font-semibold"
        @click="downloadResume"
      >
        Grab my Resume
      </UButton>
    </div>
  </UContainer>
</template>
