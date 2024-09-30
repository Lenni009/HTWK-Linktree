<script setup lang="ts">
import type { Card } from '../types/card';
import PicoStyle from './PicoStyle.vue';
import { ref, onMounted } from 'vue';
import Star from './Star.vue';

const props = defineProps<Card & { reverseHeaderOnMobile?: boolean }>();

const headingId = props.header.toLowerCase().replaceAll(' ', '-');

const headingLevel = ref<string>('');

onMounted(() => {
  const h2 = document.querySelector('h2');
  headingLevel.value = h2 ? 'h3' : 'h2';
});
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
          <Star :id />
        </div>
        <p>
          <slot></slot>
        </p>
      </header>
      <div class="project-desc-wrapper">
        <p class="project-desc">
          {{ body }}
        </p>
      </div>
    </article>
  </PicoStyle>
</template>

<style scoped lang="scss">
.project-card {
  margin-block-end: 2rem;

  .project-desc {
    white-space: pre-line;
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
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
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
</style>
