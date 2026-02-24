<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="text-center max-w-md">
      <h1 class="font-heading text-8xl text-hunter-600">{{ error?.statusCode || 500 }}</h1>
      <p class="font-body text-xl text-gray-600 mt-4">
        {{ error?.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
      </p>
      <p class="font-body text-gray-500 mt-2">
        {{ error?.statusCode === 404 ? "The page you're looking for doesn't exist." : 'Please try again later.' }}
      </p>
      <NuxtLink to="/" class="btn-primary mt-6">Back to Home</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number; message: string } }>()
</script>
