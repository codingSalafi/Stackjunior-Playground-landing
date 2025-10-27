<template>
    <div
        class="w-full md:h-[708px] py-4 md:py-0 md:pl-10 flex justify-between items-center rounded-2xl md:rounded-x-large bg-white overflow-clip">
        <div
            class="w-full h-full px-4 text-base md:text-xl text-brand-black-2 flex flex-col justify-center gap-6 md:gap-10">
            <ul class="px-4 flex flex-col gap-6 md:gap-10 text-left list-disc">
                <li v-for="(point, index) in points">
                    {{ point }}
                </li>
            </ul>
            <div v-if="active" class="flex items-center flex-wrap md:flex-nowrap gap-4 md:gap-6">
                <PrimaryButton text="Book a Demo" icon="si:ai-monitor-fill" class="w-full md:w-auto" />
                <PrimaryButton text="Download Brochure" variant="outline" icon="si:ai-monitor-fill"
                    class="w-full md:w-auto" />
            </div>
            <div v-else>
                <PrimaryButton text="Coming Soon" customClass="!bg-[grey] !text-black shadow-none font-normal cursor-default"></PrimaryButton>
            </div>
        </div>
        <div class="hidden md:flex w-full h-full items-center justify-center" :class="[rightBg]">
            <NuxtImg :src="img" alt="Stackjunior Platform" class="w-full h-full" />
        </div>
    </div>
</template>

<script setup>
import PrimaryButton from './PrimaryButton.vue';


const props = defineProps({
    points: {
        type: Array,
        required: true
    },
    rightBg: {
        type: String
    },
    img: {
        type: String,
    },
    active: {
        type: String,
        default: true
    }

})
</script>