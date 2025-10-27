<template>
    <div class="w-full max-w-[500px] min-h-[360px] md:min-h-[400px] flex flex-col justify-stretch p-6 md:p-10
         rounded-2xl md:rounded-x-large rounded-tr-none text-brand-black-2 text-left" :class="customClass">
        <p class="text-xl md:text-2xl  mb-auto">
            {{ comment }}
        </p>
        <hr class="border border-[#323232]">
        <div class="flex flex-col gap-2 items-start text-left">
            <p class="text-sm md:text-base text-brand-black-2">
                {{ name }}, {{ role }}
            </p>
            <p class="text-sm md:text-base font-medium">
                {{ school }}, {{ location }}
            </p>
        </div>
    </div>
</template>

<script setup>

const props = defineProps({
    comment: {
        type: String
    },
    name: {
        type: String
    },
    role: {
        type: String
    },
    school: {
        type: String
    },
    location: {
        type: String
    },
    customClass: {
        type: String
    }
})
</script>