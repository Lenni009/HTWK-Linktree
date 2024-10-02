<script setup lang="ts">
import { useAllItems } from '@/composables/useAllItems';
import { ref, computed } from 'vue';
import CardList from './CardList.vue';
import PicoStyle from './PicoStyle.vue';
import { useLocalStorage } from '@vueuse/core';
import { favouriteKey } from '@/variables/localStorageKeys';

const favourites = useLocalStorage<string[]>(favouriteKey, []);

const { allLinks } = useAllItems();

const allLinksWithFavouritesFirst = computed(() => {
  const itemsWithoutFavourites = allLinks.value.filter((item) => !favourites.value.includes(item.id));
  const mappedFavouriteItems = favourites.value.flatMap((id) => allLinks.value.find((item) => id === item.id) ?? []);
  return [...mappedFavouriteItems, ...itemsWithoutFavourites];
});

const searchTerm = ref('');

const searchResults = computed(() => {
  const lowerCaseSearchTerm = searchTerm.value.toLowerCase();
  const filteredLinks = allLinksWithFavouritesFirst.value.filter(
    (item) =>
      item.body.toLowerCase().includes(lowerCaseSearchTerm) || item.header.toLowerCase().includes(lowerCaseSearchTerm)
  );
  return filteredLinks;
});
</script>

<template>
  <PicoStyle>
    <search class="search-wrapper">
      <input
        v-model="searchTerm"
        type="search"
        autofocus
      />
    </search>

    <CardList :sites="searchResults" />
  </PicoStyle>
</template>

<style scoped lang="scss">
.search-wrapper {
  display: flex;
  justify-content: center;

  input {
    max-width: 300px;
  }
}
</style>
