<script setup lang="ts">
import { computed, ref } from 'vue';
import { rawUserObj, userKey } from '@/variables/localStorage';
import CardList from './CardList.vue';
import CustomLinkBtn from './CustomLinkBtn.vue';
import PicoStyle from './PicoStyle.vue';
import type { UserLocalStorage } from '@/types/localStorage';
import type { Website } from '@/types/card';
import { mapIds } from '@/helpers/mapping';
import { useAllItems } from '@/composables/useAllItems';
import { useI18n } from '@/composables/useI18n';
import { useLocalStorage } from '@vueuse/core';

const userData = useLocalStorage<UserLocalStorage>(userKey, structuredClone(rawUserObj));

const { allLinks } = useAllItems();

const { i18n } = useI18n();

const searchTerm = ref('');

const favouriteLinks = computed(() =>
  mapIds(userData.value.favourites, [...allLinks.value, ...userData.value.customSites]).filter((item) =>
    isItemSearched(item, searchTerm.value)
  )
);
const customLinks = computed(() =>
  userData.value.customSites.filter(
    (item) => !userData.value.favourites.includes(item.id) && isItemSearched(item, searchTerm.value)
  )
);
const otherLinks = computed(() =>
  allLinks.value.filter(
    (item) => !userData.value.favourites.includes(item.id) && isItemSearched(item, searchTerm.value)
  )
);

function isItemSearched(websiteObj: Website, searchString: string) {
  const lowerCaseSearchString = searchString.toLowerCase();
  const headerHasSearchString = websiteObj.header.toLowerCase().includes(lowerCaseSearchString);
  const bodyHasSearchString = websiteObj.body.toLowerCase().includes(lowerCaseSearchString);
  return headerHasSearchString || bodyHasSearchString;
}
</script>

<template>
  <PicoStyle>
    <div class="input-wrapper">
      <search class="search-wrapper">
        <input
          v-model="searchTerm"
          type="search"
          autofocus
        />
      </search>
      <CustomLinkBtn />
    </div>

    <section v-if="userData.favourites.length || !searchTerm">
      <h2>{{ i18n.favouritesHeader }}</h2>
      <CardList
        v-if="favouriteLinks.length"
        :sites="favouriteLinks"
      />
      <p v-else>{{ userData.favourites.length ? i18n.noResults : i18n.noFavourites }}</p>
    </section>

    <section v-if="userData.customSites.length || !searchTerm">
      <h2>{{ i18n.customHeader }}</h2>
      <CardList
        v-if="customLinks.length"
        :sites="customLinks"
      />
      <p v-else>{{ customLinks.length ? i18n.noResults : i18n.noCustoms }}</p>
    </section>

    <section>
      <h2>{{ i18n.otherHeader }}</h2>
      <CardList
        v-if="otherLinks.length"
        :sites="otherLinks"
      />
      <p v-else>{{ i18n.noResults }}</p>
    </section>
  </PicoStyle>
</template>

<style scoped lang="scss">
.input-wrapper {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 1rem;

  .search-wrapper {
    display: flex;
    justify-content: center;

    input {
      max-width: 300px;
    }
  }
}
</style>
