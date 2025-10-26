<script setup lang="ts">
import { useI18n } from '@/composables/useI18n';
import type { Link, Website } from '@/types/card';
import type { UserLocalStorage } from '@/types/localStorage';
import { idKey, rawUserObj, userKey } from '@/variables/localStorage';
import { useLocalStorage, useBreakpoints } from '@vueuse/core';
import { ref, useTemplateRef } from 'vue';

const breakpoints = useBreakpoints({
  tablet: 600,
});

const activeBreakpoint = breakpoints.active();

const { i18n } = useI18n();

const customLinkModal = useTemplateRef('customLinkModal');

const openModal = () => customLinkModal.value?.showModal();
const closeModal = () => customLinkModal.value?.close();

const customEntries = useLocalStorage<UserLocalStorage>(userKey, structuredClone(rawUserObj));
const id = useLocalStorage<number>(idKey, 0);

const linkUrl = ref('');
const linkText = ref('');
const linkHeader = ref('');
const linkBody = ref('');
const links = ref<Link[]>([]);

function clearInputs() {
  linkUrl.value = '';
  linkText.value = '';
  linkHeader.value = '';
  linkBody.value = '';
  links.value = [];
}

function addLink() {
  const newLink: Link = {
    link: linkUrl.value,
    text: linkText.value,
  };
  links.value.push(newLink);
  linkUrl.value = '';
  linkText.value = '';
}

function addEntry() {
  const newWebsite: Website = {
    id: `custom-${id.value++}`,
    header: linkHeader.value,
    body: linkBody.value,
    links: links.value,
  };
  customEntries.value.customSites.push(newWebsite);
  closeModal();
  clearInputs();
}

function removeLink(link: Link) {
  links.value = links.value.filter((item) => item !== link);
}
</script>

<template>
  <div class="dialog-btn-wrapper">
    <button
      class="dialog-btn"
      title="Add Link"
      @click="openModal"
    >
      +
    </button>
  </div>
  <dialog
    ref="customLinkModal"
    @click.self="closeModal"
  >
    <article>
      <header>
        <button
          aria-label="Close"
          class="close"
          form="add-close-form"
        ></button>
        <p class="font-weight-bold">{{ i18n.addLinkButton }}</p>
      </header>

      <form @submit.prevent>
        <p>
          {{ i18n.linkAddDisclaimer.main }}
          <a
            href="https://forms.gle/YP2f5McjCNdSzZED6"
            rel="noopener noreferrer"
            target="_blank"
            >{{ i18n.linkAddDisclaimer.form }}</a
          >
        </p>
        <input
          v-model.trim="linkHeader"
          :placeholder="i18n.linkHeaderPlaceholder"
        />
        <textarea
          v-model.trim="linkBody"
          :placeholder="i18n.linkBodyPlaceholder"
        ></textarea>
        <ClientOnly>
          <fieldset
            :role="activeBreakpoint === 'tablet' ? 'group' : undefined"
            class="link-data-input"
          >
            <input
              v-model.trim="linkText"
              :placeholder="i18n.linkTextPlaceholder"
              type="text"
            />
            <input
              v-model.trim="linkUrl"
              :placeholder="i18n.linkUrlPlaceholder"
              type="url"
            />
            <button
              :disabled="!linkUrl || !linkText"
              class="add-link-btn"
              @click="addLink"
            >
              {{ i18n.addLinkButton }}
            </button>
          </fieldset>
        </ClientOnly>
      </form>

      <div class="badge-list">
        <div
          v-for="link in links"
          class="badge-wrapper"
        >
          <Badge type="tip">{{ link.text }}<br />{{ link.link }}</Badge>
          <button
            class="delete-btn"
            @click="removeLink(link)"
          >
            x
          </button>
        </div>
      </div>

      <form
        class="confirm-options"
        id="add-close-form"
        method="dialog"
      >
        <button
          :disabled="!links.length || !linkHeader"
          @click="addEntry"
        >
          {{ i18n.confirmLinkButton }}
        </button>
        <button
          class="secondary"
          @click="clearInputs"
        >
          {{ i18n.cancelLinkButton }}
        </button>
      </form>
    </article>
  </dialog>
</template>

<style scoped lang="scss">
.dialog-btn-wrapper {
  aspect-ratio: 1;
  display: flex;

  .dialog-btn {
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.add-link-btn {
  text-wrap: nowrap;
}

.badge-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  .badge-wrapper {
    width: fit-content;
    position: relative;

    .delete-btn {
      all: unset;
      color: red;
      position: absolute;
      top: 0;
      right: 0.5rem;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity var(--pico-transition);
      z-index: 2;

      &:hover {
        opacity: 1;
      }
    }
  }
}

.link-data-input:not([role]) {
  border: 1px solid var(--pico-primary-border);
  border-radius: var(--pico-border-radius);
  padding: 1rem;
}

.confirm-options {
  display: flex;
  gap: 1rem;
  margin-block-start: 1rem;

  button {
    flex: 1;
  }
}
</style>
