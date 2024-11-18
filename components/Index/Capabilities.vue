<script setup lang="ts">
const items = [
  {
    label: 'Web Development',
    defaultOpen: false,
    content:
      'Empowered by Nuxt and Vue, I create fast, responsive and scalable web applications that are tailored to your needs.',
  },
  {
    label: 'Cyber Security',
    disabled: false,
    content:
      'With knowledge in cyber security, I ensure that applications are secure and protected from potential threats.',
  },
  {
    label: 'Blockchain Development',
    disabled: false,
    content:
      'My expertise in blockchain development allows me to create secure and decentralized applications using Rust, Move and Solidity.',
  },
  {
    label: 'Smart Contract Development',
    disabled: false,
    content:
      'It goes beyond that. I also develop smart contracts for blockchain applications. Ethereum, Solana, Sui, you name it!',
  },
]
</script>

<template>
  <div class="grid grid-cols-12 lg:p-20 lg:-ml-2">
    <div class="col-span-12 lg:col-span-6">
      <UContainer class="p-10 lg:px-10 lg:py-0">
        <div class="space-y-4">
          <div class="text-4xl font-semibold lg:text-5xl">Capabilities</div>
          <div
            class="font-semibold text-zinc-600 dark:text-[#A5B0B6] lg:text-xl"
          >
            Discover how I bring your vision to life.
          </div>
        </div>
      </UContainer>
    </div>
    <div class="col-span-12 lg:col-span-6">
      <UContainer class="pb-10">
        <UAccordion
          color="white"
          variant="ghost"
          size="xl"
          :ui="{
            wrapper: 'px-3',
            item: {
              size: 'lg:text-xl',
              padding: 'px-4',
            },
          }"
          :items="items"
        />
      </UContainer>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
:deep(button) {
  @apply lg:!text-2xl lg:font-semibold lg:p-4;
}
</style>
