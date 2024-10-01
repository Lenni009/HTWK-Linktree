<script setup lang="ts">
import type { Website } from '@/types/card';
import WebsiteCard from './Website.vue';
import { useData } from 'vitepress';

defineProps<{
  sites: Website[];
}>();

const { lang } = useData();
</script>

<template>
  <WebsiteCard
    v-for="site in sites"
    v-bind="site"
    :key="`${site.id}-${lang}`"
  />
</template>
