<template>
    <button :type="type" class="flex justify-center items-center gap-2 md:gap-3 rounded-full font-bold 
           text-base md:text-xl px-4 py-2 md:px-6 md:py-4 transition-all duration-300"
        :class="[variantClasses, glowClasses, customClass]">
        <div v-if="icon" class="flex items-center justify-center rounded-full" :class="iconWrapperClasses">
            <Icon :icon="icon" class="w-4 h-4 md:w-5 md:h-5" />
        </div>

        <span :class="textClasses">{{ text }}</span>
    </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    text: { type: String, default: 'Click Me' },
    icon: { type: String, default: '' },
    variant: { type: String, default: 'solid' }, // "solid" | "outline"
    type: { type: String, default: 'button' },
    customClass: { type: String, default: '' }
})

const variantClasses = computed(() =>
    props.variant === 'outline'
        ? 'border border-brand-purple bg-transparent'
        : 'bg-brand-purple'
)

const textClasses = computed(() =>
    props.variant === 'outline' ? 'text-brand-purple' : 'text-white'
)

const iconWrapperClasses = computed(() =>
    props.variant === 'outline'
        ? 'bg-brand-light-purple text-brand-purple px-3 py-2 md:px-4 md:py-3'
        : 'bg-white/20 text-white px-3 py-2 md:px-4 md:py-3'
)

const glowClasses = computed(() =>
    props.variant === 'outline'
        ? 'shadow-[0_10px_24px_rgba(92,36,255,0.35)]'
        : 'shadow-[0_12px_28px_rgba(92,36,255,0.45)]'
)
</script>
