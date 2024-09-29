<script setup lang="ts">
import type { Card } from '../types/card';
import PicoStyle from './PicoStyle.vue';
import { ref, onMounted } from 'vue';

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
          <slot name="meta"></slot>
        </div>
        <p>
          <slot></slot>
        </p>
      </header>
      <Transition>
        <div class="project-desc-wrapper">
          <p class="project-desc">
            {{ body }}
          </p>
        </div>
      </Transition>
    </article>
  </PicoStyle>
</template>

<style scoped lang="scss">
.project-card {
  margin-block-end: 2rem;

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
</style>
