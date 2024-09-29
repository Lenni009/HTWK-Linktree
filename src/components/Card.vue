<script setup lang="ts">
import type { Card } from '../types/card';
import PicoStyle from './PicoStyle.vue';
import { ref, onMounted, computed } from 'vue';
import toggleExpandIconPath from '../assets/expand.svg';
import { useData } from 'vitepress';

interface LocItems {
  collapse: string;
  expand: string;
}

const localisationData: Record<string, LocItems> = {
  de: {
    collapse: 'Schließen',
    expand: 'Öffnen',
  },
  en: {
    collapse: 'Collapse',
    expand: 'Expand',
  },
};

const props = defineProps<Card & { reverseHeaderOnMobile?: boolean }>();

const { lang } = useData();

const buttonAltText = computed(() =>
  isExpanded.value ? localisationData[lang.value]?.collapse : localisationData[lang.value]?.expand
);

const headingId = props.header.toLowerCase().replaceAll(' ', '-');

const headingLevel = ref<string>('');

onMounted(() => {
  const h2 = document.querySelector('h2');
  headingLevel.value = h2 ? 'h3' : 'h2';
});

const isExpanded = ref(false);

const toggleCardExpansion = () => (isExpanded.value = !isExpanded.value);
</script>

<template>
  <PicoStyle>
    <article class="project-card">
      <header
        :class="{ 'reverse-wrap': reverseHeaderOnMobile }"
        class="project-header"
      >
        <div class="header-left">
          <component
            :id="headingId"
            :is="headingLevel"
            class="heading"
          >
            {{ header }}
          </component>
          <slot name="meta"></slot>
        </div>
        <p>
          <slot></slot>
        </p>
      </header>
      <Transition>
        <div
          v-if="isExpanded"
          class="project-desc-wrapper"
        >
          <p class="project-desc">
            {{ body }}
          </p>
        </div>
      </Transition>
      <footer :class="{ 'no-margin': !isExpanded }">
        <button
          :aria-label="buttonAltText"
          :title="buttonAltText"
          class="toggle-button outline"
          @click="toggleCardExpansion"
        >
          <img
            :alt="buttonAltText"
            :class="{ rotate: isExpanded }"
            :src="toggleExpandIconPath"
          />
        </button>
      </footer>
    </article>
  </PicoStyle>
</template>

<style scoped lang="scss">
.project-card {
  margin-block-end: 2rem;

  .project-desc-wrapper {
    display: grid;
    grid-template-rows: 1fr;
    overflow: hidden;

    .project-desc {
      white-space: pre-line;
      min-height: 0;
      margin: 0;
    }
  }

  .project-header {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0 1rem;

    &.reverse-wrap {
      flex-wrap: wrap-reverse;
    }

    .header-left {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .heading {
      font-weight: 600;
      font-size: 1.25rem;
      padding: 0;
      border: none;
    }

    * {
      margin: 0;
    }
  }

  footer {
    &.no-margin {
      margin-block-start: -1rem;
      border-block-start: none;
      transition: margin-block-start var(--pico-transition);
    }

    .toggle-button {
      width: 100%;
      box-shadow: none;
      border: none;
      opacity: 0.8;
      transition:
        opacity var(--pico-transition),
        scale var(--pico-transition);

      &:hover {
        opacity: 1;
        scale: 1.1;
      }

      &:focus-visible {
        box-shadow: var(--pico-group-box-shadow-focus-with-button);
      }

      img {
        margin-inline: auto;
        transition: rotate var(--pico-transition);

        &.rotate {
          rotate: 180deg;
        }
      }
    }
  }
}

.v-enter-active,
.v-leave-active {
  transition: all var(--pico-transition);
}

.v-enter-from,
.v-leave-to {
  grid-template-rows: 0fr !important;
  opacity: 0;
  translate: 0 -30px;
}

.v-enter-from {
  margin-block-end: calc(var(--pico-block-spacing-vertical) * -2);
}

[data-theme='dark'] .toggle-button img {
  filter: invert(100);
}
</style>
