<template>
    <!-- Stage -->
    <div class="relative isolate mx-auto w-full h-[520px] md:h-[620px] flex items-center justify-center">

        <!-- Mobile: auto slider -->
        <div class="md:hidden w-full select-none">
            <!-- track viewport -->
            <div class="relative overflow-hidden rounded-2xl" @mouseenter="isPaused = true"
                @mouseleave="isPaused = false" @touchstart.passive="onPointerDown" @touchend.passive="onPointerUp">
                <!-- slides track -->
                <div class="flex transition-transform duration-500 ease-out"
                    :style="{ transform: `translateX(-${current * 100}%)` }">
                    <div v-for="(t, i) in items" :key="'m' + i" class="shrink-0 basis-full grow-0">
                        <TestimonialCard :comment="t.comment" :name="t.name" :role="t.role" :school="t.school"
                            :location="t.location" :customClass="t.customClass" />
                    </div>
                </div>

                <!-- nav dots -->
                <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                    <button v-for="(t, i) in items" :key="'d' + i" class="h-2.5 w-2.5 rounded-full transition"
                        :class="i === current ? 'bg-black/70' : 'bg-black/20'" @click="goTo(i)"
                        aria-label="Go to slide" />
                </div>

                <!-- optional arrows -->
                <!--
        <button class="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/70 rounded-full" @click="prev">‹</button>
        <button class="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/70 rounded-full" @click="next">›</button>
        -->
            </div>
        </div>

        <!-- Desktop: scattered stack -->
        <div class="hidden md:block w-full h-full">
            <div v-for="(t, i) in items" :key="i"
                class="absolute left-1/2 top-1/2 will-change-transform transition-all duration-300 ease-out" :style="{
                    transform: `
            translate(-50%, -50%)
            translate(${layout[i].dx}px, ${layout[i].dy}px)
            rotate(${layout[i].rotate}deg)
            ${active === i ? 'scale(1.02)' : 'scale(0.98)'}
          `,
                    zIndex: active === i ? 100 : i + 1
                }" @mouseenter="active = i" @mouseleave="active = null" @focus="active = i" @blur="active = null" tabindex="0">
                <div class="drop-shadow-xl">
                    <TestimonialCard :comment="t.comment" :name="t.name" :role="t.role" :school="t.school"
                        :location="t.location" :customClass="t.customClass" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500"/>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import TestimonialCard from '~/components/TestimonialCard.vue'

const active = ref(null)

const items = [
    {
        comment: 'Learning with Stackjunior felt like playing a game! I learned how to work with AI, classify images, built AI projects, and discovered how fun learning AI can be.',
        name: 'Jane',
        role: 'Student',
        school: 'Manar-ul-Huda',
        location: 'Sudan',
        customClass: 'bg-[#E4FFFE]'
    },
    {
        comment: 'Stackjunior helped my son become more creative, curious, and logical. It introduces advanced AI concepts in a fun, simple way that truly empowers students.',
        name: 'Adam M.',
        role: 'Parent',
        school: 'Manar-ul-Huda',
        location: 'Sudan',
        customClass: '!text-[#EEEEEE] bg-[#262626]'
    },
    {
        comment: 'Stackjunior helped my school become more creative, curious, and logical. It introduces advanced AI concepts in a fun, simple way that truly empowers students.',
        name: 'Mrs M.',
        role: 'Director',
        school: 'Pearls Garden',
        location: 'Lagos',
        customClass: 'bg-[#E4EBFF]'
    },
    {
        comment: 'Stackjunior helped my students become more creative, curious, and logical. It introduces advanced AI concepts in a fun, simple way that truly empowers students.',
        name: 'Chandur Z.',
        role: 'Teacher',
        school: 'Greater Bombay School',
        location: 'India',
        customClass: '!text-[#EEEEEE] !bg-[#FF7B43]'
    },

]

// ===== Desktop scattered layout =====
const presets = [
    { dx: -220, dy: -40, rotate: -10 },
    { dx: -60, dy: 10, rotate: -4 },
    { dx: 90, dy: -10, rotate: 3 },
    { dx: 220, dy: 80, rotate: 22 },
]

const layout = computed(() =>
    items.map((_, i) => {
        const p = presets[i % presets.length]
        const jitter = (seed, amp) =>
            ((Math.sin((i + 1) * seed) + 1) * 0.5 - 0.5) * amp
        return {
            dx: p.dx + jitter(1.7, 30),
            dy: p.dy + jitter(2.3, 30),
            rotate: p.rotate + jitter(3.1, 6),
        }
    })
)

// ===== Mobile slider state =====
const current = ref(0)
const isPaused = ref(false)
let timer = null

const next = () => {
    current.value = (current.value + 1) % items.length
}
const prev = () => {
    current.value = (current.value - 1 + items.length) % items.length
}
const goTo = (i) => { current.value = i }

const startAuto = () => {
    stopAuto()
    timer = setInterval(() => {
        if (!isPaused.value && items.length > 1) next()
    }, 4000) // autoplay interval (ms)
}
const stopAuto = () => { if (timer) { clearInterval(timer); timer = null } }

onMounted(startAuto)
onBeforeUnmount(stopAuto)

// Pause on user interaction (touch/hover)
const onPointerDown = () => { isPaused.value = true }
const onPointerUp = () => { isPaused.value = false }
</script>
