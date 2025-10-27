<template>
    <div class="w-full">
        <header class="backdrop-blur-sm fixed w-full z-10">
            <div class="mx-auto px-4 md:px-10 py-4 md:py-6 flex items-center justify-between">
                <NuxtLink to="/" class="text-white text-2xl font-bold font-nohemi">
                    <NuxtImg src="/imgs/new-logo.svg" alt="Stackjunior Logo" width="150" />
                </NuxtLink>
                <nav class="flex items-center gap-6">
                    <NuxtLink to="https://stackjunior.com/school/signup" class="text-white hover:underline">
                        <PrimaryButton text="Get Started" icon="si:ai-monitor-fill" variant="outline" customClass="border border-brand-purple" />
                    </NuxtLink>
                </nav>
            </div>
        </header>
    </div>
</template>

<script setup>
import PrimaryButton from './PrimaryButton.vue';


</script>