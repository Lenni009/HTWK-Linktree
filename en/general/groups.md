<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { groups } from '../../src/data/en/general/groups';
</script>

# University Groups

Websites for groups that meet outside of study hours.

<Website
  v-for="group in groups"
  :body="group.body"
  :header="group.header"
  :links="group.links"
/>
