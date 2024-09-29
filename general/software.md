<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { software } from '../src/data/de/general/software';
</script>

# Software

Studierende können bestimmte Software kostenlos bekommen.

<Website
  v-for="website in software"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
