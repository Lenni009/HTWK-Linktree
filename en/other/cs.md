<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { cs } from '../../src/data/en/studies/cs';
</script>

# Computer Science

The content of this site is also valid for other computer science branches, for example media informatics.

<Website
  v-for="website in cs"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
