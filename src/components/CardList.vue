<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import { syncRefs, useLocalStorage } from '@vueuse/core';
import { VueDraggable } from 'vue-draggable-plus';
import type { Website } from '@/types/card';
import WebsiteCard from './Website.vue';
import { mapIds } from '@/helpers/mapping';
import { sortKey } from '@/variables/localStorage';
import { useData } from 'vitepress';
import { useTheme } from '@/composables/useTheme';

const { theme } = useTheme();

watchEffect(() => {
  if (globalThis?.document) document.documentElement.dataset.theme = theme.value;
});

const props = defineProps<{
  sites: Website[];
}>();

const { lang, page } = useData();

const siteId = computed(() => {
  const englishPagePrefix = 'en/';
  const prefixLength = englishPagePrefix.length;
  return page.value.filePath.startsWith(englishPagePrefix)
    ? page.value.filePath.slice(prefixLength)
    : page.value.filePath;
});

const sortingState = useLocalStorage<Record<string, string[]>>(sortKey, {});

const sortingKeys = computed(() => sortingState.value[siteId.value] ?? []);
const linkKeys = ref<string[]>([]);
syncRefs(sortingKeys, linkKeys);

function buildSortedList() {
  const orderedItems = mapIds(linkKeys.value, props.sites);
  const itemsNotInIds = props.sites.filter((item) => !linkKeys.value.includes(item.id));
  const missingItems = itemsNotInIds.map((item) => ({ item, index: props.sites.indexOf(item) }));
  // oxlint-disable-next-line unicorn/no-array-for-each
  missingItems.forEach((item) => orderedItems.splice(item.index, 0, item.item));
  return orderedItems;
}

const sortedSites = computed(buildSortedList);

const siteList = ref<Website[]>(sortedSites.value);
syncRefs(sortedSites, siteList);

const sortOrder = computed(() => siteList.value.map((item) => item.id));
watchEffect(() => {
  sortingState.value = { ...sortingState.value, [siteId.value]: sortOrder.value };
});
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
