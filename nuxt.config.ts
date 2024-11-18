// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxtjs/google-fonts', '@nuxt/image', '@vueuse/nuxt'],
  colorMode: {
    preference: 'dark',
  },
  googleFonts: {
    download: true,
    families: {
      Inter: [400, 600, 700],
    },
  },
})
