<script setup lang="ts">
import { useData } from 'vitepress';
import CardList from './CardList.vue';
import type { Website } from '@/types/card';
import { useLocalStorage } from '@vueuse/core';
import { favouriteKey } from '@/variables/localStorageKeys';
import { computed } from 'vue';

const { lang } = useData();

const favourites = useLocalStorage<string[]>(favouriteKey, []);

const deData = import.meta.glob('/src/data/de/**/*.ts', { eager: true, import: 'default' });
const enData = import.meta.glob('/src/data/en/**/*.ts', { eager: true, import: 'default' });

const mappedData: Record<string, unknown> = {
  de: deData,
  en: enData,
};

const usedDataSet = computed(() => mappedData[lang.value]);

// using !! instead of Boolean() because for some reason Boolean() doesn't filter out `null` in TypeScript's eyes
const validateDataFormat = (data: unknown): data is Website =>
  typeof data === 'object' && !!data && 'id' in data && 'header' in data && 'body' in data && 'links' in data;

function mapData(dataset: unknown): Website[] {
  if (typeof dataset !== 'object' || !dataset) return [];
  const datasetValues = Object.values(dataset).flat();
  if (!Array.isArray(datasetValues)) return [];
  const websiteObjects = datasetValues.filter(validateDataFormat);
  const usedObjects = favourites.value.flatMap((id) => websiteObjects.find((item) => id === item.id) ?? []);
  return usedObjects;
}

const favouriteObjects = computed(() => mapData(usedDataSet.value));

interface LocalisationObj {
  yourFavourites: string;
  noFavourites: string;
}

const localisation: Record<string, LocalisationObj> = {
  de: {
    yourFavourites: 'Deine ausgewählten Favoriten:',
    noFavourites: 'Noch keine Links als Favorit markiert.',
  },
  en: {
    yourFavourites: 'Your selected favourites:',
    noFavourites: 'No links marked as favourite yet.',
  },
};
</script>

<template>
  <p v-if="favouriteObjects.length">{{ localisation[lang].yourFavourites }}</p>
  <p v-else>{{ localisation[lang].noFavourites }}</p>
  <CardList :sites="favouriteObjects" />
</template>
