<script setup lang="ts">
import Website from '../src/components/Website.vue';
import { socialMedia } from '../src/data/de/general/social';
</script>

# Social Media

Offizielle und inoffizielle Social Media Accounts der HTWK.

Sofern erforderlich erfolgt der Login über das System der Plattform, unabhängig vom HTWK Login.

<Website
  v-for="website in socialMedia"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
