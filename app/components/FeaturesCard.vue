<template>
    <div class="min-h-[500px] md:min-h-[640px] rounded-2xl md:rounded-x-large h-full
           flex flex-col justify-between px-4 md:px-6 pt-10 md:pt-20
           transition-all duration-300 ease-out shadow-xl cursor-pointer" :class="[
            customClass,
            active ? 'scale-[1.02] -translate-y-2' : 'scale-[0.98]',
        ]">
        <div class="flex flex-col gap-1 md:gap-2 max-w-[450px]">
            <h3 class="text-left text-xl md:text-2xl font-nohemi font-bold text-[#F0F0F0]">
                {{ title }}
            </h3>
            <p class="text-left text-base md:text-xl text-[#DADADA]">
                {{ description }}
            </p>
        </div>

        <!-- If you aren't using @nuxt/image, swap to <img> -->
        <NuxtImg :src="image" :alt="`Picture describing ${title} feature card`" class="max-w-[450px]" />
    </div>
</template>

<script setup>
const props = defineProps({
    title: { type: String, required: true },
    description: { type: String, required: true },
    customClass: { type: String, default: '' },
    image: { type: String, default: '' },
    active: { type: Boolean, default: false } // 👈 new
})
</script>
