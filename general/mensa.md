<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { mensa } from '../src/data/de/general/mensa';
</script>

# Mensa

Speisepläne der Mensa im Lipsiusbau.

<Website
  v-for="website in mensa"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
