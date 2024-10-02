<script setup lang="ts">
import type { Website } from '@/types/card';
import WebsiteCard from './Website.vue';
import { useData } from 'vitepress';
import { VueDraggable } from 'vue-draggable-plus';
import { ref } from 'vue';

const props = defineProps<{
  sites: Website[];
}>();

const { lang } = useData();

const siteList = ref(props.sites);
</script>

<template>
  <VueDraggable
    v-model="siteList"
    :animation="250"
    handle=".handle"
  >
    <WebsiteCard
      v-for="site in sites"
      v-bind="site"
      :key="`${site.id}-${lang}`"
    />
  </VueDraggable>
</template>
