<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { mensa } from '../../src/data/en/general/mensa';
</script>

# Canteen

Menus of the canteen in the Lipsius building.

<Website
  v-for="website in mensa"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
