<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { websites } from '../../src/data/en/general/websites';
</script>

# Websites

Websites that are relevant for all students of the HTWK Leipzig.

Login is done with your name abbreviation and the HTWK password.

<Website
  v-for="website in websites"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
