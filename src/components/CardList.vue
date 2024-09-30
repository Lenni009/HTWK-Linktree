<script setup lang="ts">
import type { Website } from '@/types/card';
import WebsiteCard from './Website.vue';

defineProps<{
  sites: Website[];
}>();
</script>

<template>
  <WebsiteCard
    v-for="site in sites"
    v-bind="site"
    :key="site.id"
  />
</template>
