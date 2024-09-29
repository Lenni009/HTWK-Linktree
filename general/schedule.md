<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { schedule } from '../src/data/de/general/schedule';
</script>

# Stundenplan

Stunden- und Semesterpläne.

<Website
  v-for="website in schedule"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
