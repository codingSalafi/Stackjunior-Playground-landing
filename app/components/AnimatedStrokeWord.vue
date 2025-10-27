<template>
    <!-- Wrap so it behaves like a word in a line of text -->
    <span class="inline-block align-baseline" :style="{ height: lineHeight }">
        <svg :viewBox="`0 0 100 30`" preserveAspectRatio="xMinYMid meet" class="block"
            :style="{ width, height: lineHeight }">
            <text x="0" y="22" <!-- baseline inside 30px viewBox -->
                :style="{
                fontFamily,
                fontWeight,
                letterSpacing,
                }"
                :fill="fill"
                :stroke="stroke"
                :strokeWidth="strokeWidth"
                stroke-linecap="round"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
                class="animated-stroke"
                :class="{'animated-stroke--delay': delay>0}"
                >{{ text }}</text>
        </svg>
    </span>
</template>

<script setup>
const props = defineProps({
    text: { type: String, required: true },
    // sizing relative to surrounding text
    width: { type: String, default: 'auto' },        // e.g. '6ch', '8em', or 'auto'
    lineHeight: { type: String, default: '1em' },    // keeps it aligned with your text
    fontFamily: { type: String, default: '"Nohemi", "Neue Montreal", sans-serif' },
    fontWeight: { type: String, default: '900' },
    letterSpacing: { type: String, default: '0' },
    stroke: { type: String, default: '#0037FF' },    // your brand blue
    fill: { type: String, default: 'transparent' },  // set to 'currentColor' to fill after
    strokeWidth: { type: [Number, String], default: 2.5 },
    duration: { type: Number, default: 1200 },       // ms
    delay: { type: Number, default: 0 }              // ms
})
</script>

<style scoped>
/* We don't know exact path length of <text>, so use a big dash and animate to 0 */
.animated-stroke {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    animation: draw var(--dur, 1200ms) ease-out forwards;
}

.animated-stroke--delay {
    animation-delay: var(--delay, 0ms);
}

.animated-stroke {
    /* expose props to CSS vars via inline style on the element (Nuxt/Vue keeps them) */
    --dur: v-bind(duration+'ms');
    --delay: v-bind(delay+'ms');
}

@keyframes draw {
    to {
        stroke-dashoffset: 0;
    }
}
</style>
