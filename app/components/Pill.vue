<template>
    <div class="w-fit mx-auto px-6 py-4 rounded-full" :class="[variantClasses, customClass]">
        <p class="text-sm md:text-base">
            {{ text }}
        </p>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    text: {
        type: String,
        required: true
    },
    variant: {
        type: String,
        default: "light"
    },
    customClass:{
        type: String,
        default:''
    }
})

const variantClasses = computed(() =>
    props.variant === 'dark'
        ? 'text-white'
        : 'text-[#171717]'
)
</script>