// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
  ],
  css: ['@/assets/css/main.css',
    'aos/dist/aos.css'
  ],
  app: {
    head: {
      title: 'Stackjunior - Creation & Learning Layer for K-12 AI',
      meta: [
        { name: 'description', content: 'Like Scratch, but for AI. Kids and teens learn, train, and build AI projects safely.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:title', content: 'Stackjunior' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: '/og-cover.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ]
    }
  },
  nitro: { prerender: { crawlLinks: true } } // ensure all routes get SSG'd
})
