<script setup lang="ts">
import { useAllItems } from '@/composables/useAllItems';
import { ref, computed } from 'vue';
import CardList from './CardList.vue';
import PicoStyle from './PicoStyle.vue';
import { useLocalStorage } from '@vueuse/core';
import { favouriteKey } from '@/variables/localStorageKeys';
import { mapIds } from '@/helpers/mapping';
import type { Website } from '@/types/card';

const favourites = useLocalStorage<string[]>(favouriteKey, []);

const { allLinks } = useAllItems();

const searchTerm = ref('');

const favouriteLinks = computed(() =>
  mapIds(favourites.value, allLinks.value).filter((item) => isItemSearched(item, searchTerm.value))
);
const otherLinks = computed(() =>
  allLinks.value.filter((item) => !favourites.value.includes(item.id) && isItemSearched(item, searchTerm.value))
);

function isItemSearched(websiteObj: Website, searchTerm: string) {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();
  const headerHasSearchTerm = websiteObj.header.toLowerCase().includes(lowerCaseSearchTerm);
  const bodyHasSearchTerm = websiteObj.body.toLowerCase().includes(lowerCaseSearchTerm);
  return headerHasSearchTerm || bodyHasSearchTerm;
}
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

    <!--TODO: don't duplicate code-->

    <section>
      <h2>Favourites</h2>
      <CardList
        v-if="favouriteLinks.length"
        :sites="favouriteLinks"
      />
      <p v-else>No results</p>
    </section>

    <section>
      <h2>All Sites</h2>
      <CardList
        v-if="otherLinks.length"
        :sites="otherLinks"
      />
      <p v-else>No results</p>
    </section>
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
