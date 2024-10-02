<script setup lang="ts">
import type { Website } from '@/types/card';
import WebsiteCard from './Website.vue';
import { useData } from 'vitepress';
import { VueDraggable } from 'vue-draggable-plus';
import { ref, computed } from 'vue';
import { useLocalStorage } from '@vueuse/core';
import { sortKey } from '@/variables/localStorageKeys';

const props = defineProps<{
  sites: Website[];
}>();

const { lang, page } = useData();

const siteId = computed(() =>
  page.value.filePath.startsWith('en/') ? page.value.filePath.slice(3) : page.value.filePath
);

const sortingState = useLocalStorage<{
  [siteId: string]: {
    [linkId: string]: number;
  };
}>(sortKey, {});

function spliceObj(unsortedArray: Website[], sortedArray: Website[], idMapping: Record<string, number>) {
  if (!unsortedArray.length) return sortedArray;
  const newIndex = sortedArray.length;
  const modifiedIndexEntries = Object.entries(idMapping);
  const itemId = modifiedIndexEntries.find((item) => item[1] === newIndex)?.[0];
  const splicedArray = [];
  if (itemId) {
    const itemIndex = unsortedArray.findIndex((item) => item.id === itemId);
    const pickedLink = unsortedArray[itemIndex];
    sortedArray.push(pickedLink);
    const newUnsortedArray = unsortedArray.toSpliced(itemIndex, 1);
    splicedArray.push(...newUnsortedArray);
  } else {
    const pickedLink = unsortedArray[0];
    sortedArray.push(pickedLink);
    const newUnsortedArray = unsortedArray.toSpliced(0, 1);
    splicedArray.push(...newUnsortedArray);
  }
  return spliceObj(splicedArray, sortedArray, idMapping);
}

const linkKeys = computed(() => sortingState.value[siteId.value] ?? {});

const sortedSites = computed(() => spliceObj(props.sites, [], linkKeys.value));

const siteList = ref<Website[]>(sortedSites.value);

// https://stackoverflow.com/questions/22740825/how-to-determine-which-element-was-moved-in-an-array
// const newSortOrder = computed(() => siteList.value.map((item) => item.id));
// watch(newSortOrder, (newVal) => (sortingState.value = { ...sortingState.value, [siteId.value]: newVal }));
// watchEffect(() => console.log(sortedLinkKeys.value));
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
