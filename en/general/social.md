<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { socialMedia } from '../../src/data/de/general/social';
</script>

# Social Media

Official and unofficial social media accounts of the HTWK.

If necessary, the login is done via the specific platform's system, independent of the HTWK login.

<Website
  v-for="website in socialMedia"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
