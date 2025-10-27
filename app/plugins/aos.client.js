import AOS from 'aos'

export default defineNuxtPlugin((nuxtApp) => {
  // init once on client
  AOS.init({
    duration: 700,         // default animation duration
    easing: 'ease-out',    // default easing
    once: false,           // animate every time you scroll up/down
    mirror: false,         // whether elements animate out when scrolling past
    offset: 80,            // trigger offset in px
    // disable: 'phone',   // uncomment to disable on phones
  })

  // re-run on route changes (Nuxt pages)
  nuxtApp.hook('page:finish', () => {
    // AOS needs a small delay to recalc positions after DOM updates
    setTimeout(() => AOS.refreshHard(), 0)
  })
})
