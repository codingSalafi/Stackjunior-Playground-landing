<template>
    <div class="flex flex-col gap-4 md:gap-6">
        <div
            class="h-full min-h-[400px] md:min-h-[468px] p-4 pt-6 flex flex-col justify-stretch bg-white rounded-2xl md:rounded-x-large">
            <div class="mb-auto flex flex-col items-start text-left -rotate-12 max-w-[245px] mt-4">
                <h4 class="text-2xl md:text-4xl font-nohemi font-black text-brand-blue">
                    {{title}}
                </h4>
                <p class="text-xl md:text-2xl text-brand-black-1 font-nohemi">
                    by {{creator}}
                </p>
            </div>
            <div class="relative">
                <svg width="100%" height="100%" viewBox="0 0 343 278" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 91.9739C0 83.0164 6.14643 75.2292 14.8589 73.1485L318.891 0.538415C331.057 -2.36698 342.742 6.85626 342.742 19.3638V258.552C342.742 269.241 334.076 277.907 323.387 277.907H19.3548C8.66543 277.907 0 269.241 0 258.552V91.9739Z"
                        :fill="bgColor" />
                </svg>
                <div class="absolute left-1/4 -top-5 md:-top-10 rotate-12 rounded-x-large md:rounded-48 max-w-[120px] md:max-w-[178px] max-h-[178px] bg-white p-4">
                    <img :src="image" alt="">
                </div>
            </div>


        </div>
        <div class="flex items-center justify-between gap-4">
            <PrimaryButton text="Try it" icon="solar:play-bold" />
            <PrimaryButton text="Build your own" icon="carbon:model-builder" variant="outline"
                customClass="!bg-[#F3ECFF]" />
        </div>
    </div>
</template>

<script setup>

const props = defineProps({
    title:{
        type: String,
        required: true
    },
    creator:{
        type: String,
    },
    image:{
        type:String
    },
    bgColor:{
        type: String,
        default: '#6068FF'
    }
})
</script>