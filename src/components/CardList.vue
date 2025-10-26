<script setup lang="ts">
import type { Website } from '@/types/card';
import WebsiteCard from './Website.vue';
import { useData } from 'vitepress';
import { VueDraggable } from 'vue-draggable-plus';
import { ref, computed, watchEffect } from 'vue';
import { syncRefs, useLocalStorage } from '@vueuse/core';
import { sortKey } from '@/variables/localStorage';
import { mapIds } from '@/helpers/mapping';
import { useTheme } from '@/composables/useTheme';

const { theme } = useTheme();

watchEffect(() => {
  if (globalThis?.document) document.documentElement.dataset.theme = theme.value;
});

const props = defineProps<{
  sites: Website[];
}>();

const { lang, page } = useData();

const siteId = computed(() =>
  page.value.filePath.startsWith('en/') ? page.value.filePath.slice(3) : page.value.filePath
);

const sortingState = useLocalStorage<Record<string, string[]>>(sortKey, {});

const sortingKeys = computed(() => sortingState.value[siteId.value] ?? []);
const linkKeys = ref<string[]>([]);
syncRefs(sortingKeys, linkKeys);

function buildSortedList() {
  const orderedItems = mapIds(linkKeys.value, props.sites);
  const itemsNotInIds = props.sites.filter((item) => !linkKeys.value.includes(item.id));
  const missingItems = itemsNotInIds.map((item) => ({ item, index: props.sites.indexOf(item) }));
  missingItems.forEach((item) => orderedItems.splice(item.index, 0, item.item));
  return orderedItems;
}

const sortedSites = computed(buildSortedList);

const siteList = ref<Website[]>(sortedSites.value);
syncRefs(sortedSites, siteList);

const sortOrder = computed(() => siteList.value.map((item) => item.id));
watchEffect(() => (sortingState.value = { ...sortingState.value, [siteId.value]: sortOrder.value }));
</script>

<template>
  <VueDraggable
    v-model="siteList"
    :animation="250"
    handle=".handle"
  >
    <WebsiteCard
      v-for="site in siteList"
      v-bind="site"
      :key="`${site.id}-${lang}`"
    />
  </VueDraggable>
</template>
