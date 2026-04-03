<script setup lang="ts">
import { computed, useTemplateRef } from 'vue';
import { useElementHover, useLocalStorage } from '@vueuse/core';
import type { Website } from '@/types/card';
import trashCan from '@/assets/trash_red.svg';
import trashCanFilled from '@/assets/trash_red_fill.svg';
import { useI18n } from '@/composables/useI18n';
import { userKey } from '@/variables/localStorage';

defineProps<{
  linkId: string;
}>();

const { i18n } = useI18n();

const hoverElement = useTemplateRef('hoverElement');

const isHovered = useElementHover(hoverElement);

const icon = computed(() => (isHovered.value ? trashCanFilled : trashCan));

const confirmDeleteModal = useTemplateRef('confirmDeleteModal');

const openModal = () => confirmDeleteModal.value?.showModal();
const closeModal = () => confirmDeleteModal.value?.close();

const userData = useLocalStorage<{ favourites: string[]; customSites: Website[] }>(userKey, {
  favourites: [],
  customSites: [],
});

function removeSite(siteId: string) {
  const newFavourites = userData.value.favourites.filter((id) => id !== siteId);
  const newCustomSites = userData.value.customSites.filter(({ id }) => id !== siteId);

  userData.value = { favourites: newFavourites, customSites: newCustomSites };
}
</script>

<template>
  <button
    :title="i18n.deleteLinkTitle"
    class="delete-btn"
    ref="hoverElement"
    @click="openModal"
  >
    <img
      :src="icon"
      alt="Delete"
    />
  </button>

  <dialog
    ref="confirmDeleteModal"
    @click.self="closeModal"
  >
    <article class="delete-confirm">
      <header>
        <button
          :aria-label="i18n.closeModal"
          class="close"
          form="confirm-delete-form"
        ></button>
        <p class="font-weight-bold">{{ i18n.deleteLinkHeader }}?</p>
      </header>
      <form
        class="modal-buttons"
        id="confirm-delete-form"
        method="dialog"
      >
        <button @click="removeSite(linkId)">{{ i18n.deleteLinkConfirm }}</button>
        <button class="secondary">{{ i18n.cancelButton }}</button>
      </form>
    </article>
  </dialog>
</template>

<style scoped lang="scss">
.delete-btn {
  all: unset;
  cursor: pointer;
}

.delete-confirm {
  max-width: 300px;
}

.modal-buttons {
  display: flex;
  gap: 1rem;

  button {
    flex: 1;
  }
}
</style>
