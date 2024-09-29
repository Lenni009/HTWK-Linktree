<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { locations } from '../../src/data/en/general/location';
</script>

# Location Plan

What is where?

<Website
  v-for="location in locations"
  :body="location.body"
  :header="location.header"
  :links="location.links"
/>
