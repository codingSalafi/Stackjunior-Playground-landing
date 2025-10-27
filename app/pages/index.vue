<template>
    <main
        class="relative min-h-screen text-brand-black-2 px-4 md:px-10 pt-[120px] pb-6 flex flex-col gap-14 md:gap-[120px]">
        <Header class="absolute left-0 top-0" />
        <section class="h-full flex flex-col items-center gap-4 md:gap-6 justify-center text-center">
            <h1
                class="text-5xl md:text-[128px] max-w-[900px] mx-auto font-extrabold font-nohemi text-black leading-[0.95]">
                <span class="word-animate" style="--delay:0.0s">The &nbsp;</span>

                <span class="text-brand-blue ml-2">
                    <span class="word-animate" style="--delay:0.3s"> AI</span><br />
                    <span class="word-animate" style="--delay:.5s">Play</span>
                    <img src="/imgs/device.png" alt="" class="w-10 md:w-40 h-10 md:h-40 inline animate-pop"
                        style="--delay:.24s" />
                    <span class="word-animate" style="--delay:.7s">ground</span>
                </span>
                <span class="word-animate pr-4" style="--delay:0.9s">for the</span>
                <span class="text-brand-deep-orange">
                    <span class="word-animate" style="--delay:1s">Next&nbsp;</span>
                    <span class="word-animate" style="--delay:1.2s">Genera</span>
                    <img src="/imgs/child.png" alt="" class="w-10 md:w-40 rotate-12 inline animate-pop"
                        style="--delay:1.4s" />
                    <span class="word-animate" style="--delay:1.6s">tion</span>
                </span>
            </h1>
            <p class="text-base md:text-2xl text-brand-black-1 max-w-[900px] leading-[]" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500">
                Stackjunior is the creation and learning layer for
                K-12 AI where kids and teens learn, train, and
                build their own AI creations, from smart models
                to full apps, in a fun, safe, and easy way. No coding required.
            </p>
            <div class="flex gap-4" data-aos="fade-up" data-aos-delay="180" data-aos-duration="500">
                <PrimaryButton text="Book a Demo" icon="si:ai-monitor-fill" customClass="bg-brand-purple" />
            </div>

            <div class="w-full" data-aos="fade-up" data-aos-delay="200" data-aos-duration="500">
                <div class="w-full flex justify-center items-center bg-brand-light-purple rounded-x-large p-6 md:p-10">
                    <img src="/imgs/playground-demo.png" alt="Stackjunior Playground Sneak Peek"
                        class="w-full max-w-5xl" />
                </div>

            </div>
        </section>
        <section class="h-full w-full flex 
            flex-col items-center gap-4 md:gap-6 justify-center text-center">
            <div class="flex flex-col gap-4 md:gap-6 text-center max-w-[620px] mx-auto" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500">
                <Pill text="For Students" customClass="bg-[#FFC56E]" />
                <h2 class="text-4xl md:text-[64px] text-brand-black-1 font-nohemi font-black">
                    Play. Build. Share.
                </h2>
                <p class="text-base md:text-2xl text-brand-black-2">
                    Turn imagination into real AI creations
                    — chatbots that talk, cameras that see, and AI agent with
                    voices that respond.
                </p>
            </div>
            <p class="text-base md:text-2xl font-bold" data-aos="fade-up" data-aos-delay="150" data-aos-duration="800">
                hover/click on each card to reveal fully
            </p>
            <div class="relative isolate w-fit mx-auto">
                <div class="flex items-stretch overflow-visible">
                    <div v-for="(f, i) in features" :key="f.title"
                        class="relative transition-all duration-300 will-change-transform" :style="{
                            marginLeft: i === 0 ? '0px' : `-${overlapPx}px`,
                            zIndex: activeIndex === i ? 100 : i + 1
                        }" @mouseenter="activeIndex = i" @mouseleave="activeIndex = null" data-aos="fade-left"
                        :data-aos-delay="i * 350" data-aos-duration="500">
                        <!-- inner wrapper handles hover transform -->
                        <div :class="[
                            'transition-transform duration-300',
                            activeIndex === i ? 'scale-[1.02] -translate-y-2' : 'scale-[0.98]'
                        ]">
                            <FeaturesCard :title="f.title" :description="f.description" :image="f.image"
                                :customClass="f.bg" :active="activeIndex === i" />
                        </div>
                    </div>
                </div>

            </div>
        </section>
        <section class="h-full w-full flex 
            flex-col items-center gap-4 md:gap-6 justify-center text-center">
            <div class="flex flex-col gap-4 md:gap-6 text-center max-w-[620px] mx-auto" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500">
                <Pill text="For Schools" customClass="bg-[#96D1FF]" />
                <h2 class="text-4xl md:text-[64px] leading-[105%] text-brand-black-1 font-nohemi font-black">
                    Modern AI Learning, Zero Hassle
                </h2>
                <p class="text-base md:text-2xl text-brand-black-2">
                    Bring hands-on modern AI skills to your classrooms. No expertise needed.
                </p>
            </div>
            <div class="w-full" data-aos="fade-up" data-aos-delay="150" data-aos-duration="500">
                <BentoStyleCard :points="benefitsForSchool" :active="true" right-bg="bg-[#FFC700]"
                    img="/imgs/platform-screenshots.svg" />
            </div>
        </section>
        <section class="h-full w-full flex 
            flex-col items-center gap-4 md:gap-6 justify-center text-center">
            <div class="flex flex-col gap-4 md:gap-6 text-center max-w-[620px] mx-auto" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500">
                <Pill text="For Schools" customClass="bg-[#FFE5F9]" />
                <h2 class="text-4xl md:text-[64px] leading-[105%] text-brand-black-1 font-nohemi font-black">
                    Future-Proof Learning that Kids Love
                </h2>
                <p class="text-base md:text-2xl text-brand-black-2">
                    Watch confidence and skills grow as your child learns AI by creating with it.
                </p>
            </div>
            <div class="w-full" data-aos="fade-up" data-aos-delay="150" data-aos-duration="500">
                <BentoStyleCard :points="benefitsForParents" :active="false" right-bg="bg-[#E2D2F6]"
                    img="/imgs/hand-holding-phone.svg" />
            </div>
        </section>
        <section class="max-w-[1500px] mx-auto flex items-center justify-between gap-6">
            <div v-for="(stat, index) in stats"
                class="max-w-[265px] flex flex-col items-center justify-center gap-3 text-center" data-aos="fade-up"
                :data-aos-delay="index * 150" data-aos-duration="500">
                <h4 class="text-4xl md:text-[64px] font-black" :class="stat.titleColor">
                    {{ stat.title }}
                </h4>
                <p class="text-xl md:text-2xl">
                    {{ stat.subtext }}
                </p>
                <p class="text-sm italic md:text-base text-[#595959]">
                    {{ stat.source }}
                </p>
            </div>
        </section>
        <section class="h-full w-full flex 
            flex-col items-center py-6 md:py-10
             gap-4 md:gap-6 justify-center text-center bg-[#0037FF] rounded-2xl md:rounded-x-large" data-aos="fade-up"
            data-aos-delay="150" data-aos-duration="500">
            <div class="flex flex-col gap-4 md:gap-6 text-center max-w-[620px] mx-auto" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500">
                <Pill text="Inside the Playground" customClass="bg-[#BCFFC3]" />
                <h2 class="text-4xl md:text-[64px] leading-[105%] text-brand-white font-nohemi font-black">
                    What Kids Can Build
                </h2>
                <p class="text-base md:text-2xl text-[#DCDCDC]">
                    Real AI projects with kid-friendly workflows.
                </p>
            </div>
            <div class="flex items-center justify-center gap-8 md:gap-12 flex-wrap md:flex-nowrap">
                <ProjectCard v-for="(creation, index) in creations" :title="creation.title" :creator="creation.creator"
                    :image="creation.image" :bgColor="creation.bgColor" data-aos="fade-up" :data-aos-delay="index * 350"
                    data-aos-duration="500" />
            </div>
        </section>
        <section class="h-full w-full flex 
            flex-col items-center
             gap-4 md:gap-6 justify-center text-center rounded-2xl md:rounded-x-large">
            <div class="flex flex-col gap-4 md:gap-6 text-center max-w-[620px] mx-auto" data-aos="fade-up"
                data-aos-delay="150" data-aos-duration="500">
                <Pill text="L❤️ved by many " customClass="bg-[#96D1FF]" />
                <h2 class="text-4xl md:text-[64px] leading-[105%] text-brand-black-1 font-nohemi font-black">
                    Don’t Just Take Our Word for it. Take theirs
                </h2>
                <p class="text-base md:text-2xl text-brand-black-2">
                    From classrooms to living rooms, the Playground sparks curiosity.
                </p>
            </div>
            <div class="w-full flex justify-center">
                <TestimonialsStack />
            </div>
        </section>

        <section class="h-full w-full flex 
            flex-col items-center bg-[#FFC700]
             gap-4 md:gap-6 justify-center text-center rounded-2xl md:rounded-x-large" data-aos="fade-up"
            data-aos-delay="150" data-aos-duration="500">
            <div class="w-full flex items-center justify-between p-6 md:p-10 flex-wrap md:flex-nowrap gap-4 md:gap-0">
                <div class="flex flex-col items-start gap-4 md:gap-6 max-w-[746px] text-left">
                    <h5 class="text-4xl md:text-[64px] leading-[105%] font-nohemi font-black">
                        Bring Stackjunior to your classroom
                    </h5>
                    <p class="text-xl md:text-2xl text-[#3F3F3F]">
                        Give students superpowers to build with
                        AI safely, creatively, and confidently.
                    </p>
                    <PrimaryButton text="Get Started" icon="si:ai-monitor-fill" customClass="w-fit" />
                </div>
                <div class="">
                    <img src="/imgs/ai-in-system.png" alt="">
                </div>
            </div>
        </section>

        <section class="w-full flex items-center justify-between flex-wrap md:flex-nowrap gap-4 md:gap-0">
            <div
                class="flex flex-col gap-2 items-start text-left text-base md:text-xl text-brand-black-2 w-full md:max-w-[303px]">
                <img src="/imgs/new-logo.svg" alt="">
                <p class="">
                    Give students superpowers to be prepared for the inevitable AI future.
                </p>
            </div>
            <div
                class="flex flex-col gap-2 items-start md:items-end text-left md:text-right text-base md:text-xl text-brand-black-2 ">
                <p> © 2025 Stackjunior. All rights reserved.</p>
                <div class="flex items-center justify-start md:justify-end gap-2 md:gap-4 ">
                    <NuxtLink to="mailto:hi@stackjunior.com" target="blank" class="underline">
                        hi@stackjunior.com
                    </NuxtLink>
                    <NuxtLink to="https://www.facebook.com/mystackjunior" target="blank" class="underline">
                        Facebook
                    </NuxtLink>
                    <NuxtLink to="https://www.instagram.com/trystackjunior" target="blank" class="underline">
                        Instagram
                    </NuxtLink>
                    <NuxtLink to="https://www.linkedin.com/company/mystackjunior" target="blank" class="underline">
                        LinkedIn
                    </NuxtLink>
                </div>
            </div>
        </section>
    </main>

</template>

<script setup>
import { ref } from 'vue';
import BentoStyleCard from '~/components/BentoStyleCard.vue';
import FeaturesCard from '~/components/FeaturesCard.vue';
import Header from '~/components/Header.vue';
import Pill from '~/components/Pill.vue';
import PrimaryButton from '~/components/PrimaryButton.vue';
import ProjectCard from '~/components/ProjectCard.vue';
import TestimonialsStack from '~/components/TestimonialsStack.vue';


const activeIndex = ref(null)
const overlapPx = 180

const features = ref([
    {
        title: 'Build with Flow Blocks',
        description: 'Drag-drop-and-connect AI flow blocks for chat, vision, speech, images, directions, guide etc.',
        image: '/imgs/playground-components.svg',
        bg: 'bg-[#0037FF]'
    },
    {
        title: 'Share & Remix',
        description: 'Publish your AI creations to the Creations Store. Get high-fives, runs and shares. Others can also remix your creations via remix (coming soon).',
        image: '/imgs/project-cards.svg',
        bg: 'bg-[#353535]'
    },
    {
        title: 'Earn Recognition',
        description: 'Level up your status and ranking with challenges and XPs.',
        image: '/imgs/recognition.svg',
        bg: 'bg-[#5100A1]'
    }
])

const benefitsForSchool = ref([
    'Plug-and-play learning support content',
    'Teacher dashboard & assessment rubrics',
    'ISTE‑inspired standards alignment',
    'Competitions & showcase events'
])

const benefitsForParents = ref([
    'Safe, moderated and privacy- first',
    'Certificates and project portfolio',
    'Short lessons for guidance',
    'Future-ready skills through play and building'
])

const stats = ref([
    {
        title: '300M',
        subtext: 'Jobs to be impacted by AI',
        source: 'Goldman Sachs',
        titleColor: 'text-[#F600FF]'
    },
    {
        title: '14%',
        subtext: 'Workers that will need to change career by 2030',
        source: 'McKinsey',
        titleColor: 'text-[#FF3300]'
    },
    {
        title: '50+',
        subtext: 'Partner schools & growing',
        source: 'Stackjunior',
        titleColor: 'text-[#6500FF]'
    },
])

const creations = ref([
    {
        title: "Medic Model",
        creator: 'Stackjunior',
        image: '/imgs/microscope.png'
    },
    {
        title: "CartoonLM",
        creator: 'Stackjunior',
        image: '/imgs/bear.png',
        bgColor: '#FF0B80',
    },
    {
        title: "Medic Model",
        creator: 'Stackjunior',
        image: '/imgs/headphone.png',
        bgColor: '#FFC700'
    },
])

</script>

<style scoped>
@media (max-width: 768px) {
    :root {}
}

.word-animate {
    display: inline-block;
    /* give clip-path a real box */
    opacity: 0;
    clip-path: inset(0 100% 0 0);
    /* hidden from the right */
    animation: draw-in var(--dur, .8s) ease-out forwards;
    animation-delay: var(--delay, 0s);
    will-change: clip-path, opacity;
}

/* Optional: reveal from the left ➜ right (default above)
   You can also add these helpers if you want different directions: */
.word-animate.from-right {
    clip-path: inset(0 0 0 100%);
}

.word-animate.from-top {
    clip-path: inset(100% 0 0 0);
}

.word-animate.from-bottom {
    clip-path: inset(0 0 100% 0);
}

@keyframes draw-in {
    to {
        opacity: 1;
        clip-path: inset(0 0 0 0);
    }
}

.animate-pop {
    display: inline-block;
    transform-origin: center;
    opacity: 0;
    transform: scale(.6) rotate(var(--start-rot, 0deg));
    animation: pop-in var(--pop-dur, .5s) cubic-bezier(.68, -.55, .265, 1.55) forwards;
    animation-delay: var(--delay, 0s);
}

@keyframes pop-in {
    to {
        opacity: 1;
        transform: scale(1) rotate(var(--end-rot, 12deg));
    }
}

/* Accessibility: prefer reduced motion */
@media (prefers-reduced-motion: reduce) {

    .word-animate,
    .animate-pop {
        animation: none !important;
        opacity: 1 !important;
        clip-path: none !important;
        transform: none !important;
    }
}
</style>
