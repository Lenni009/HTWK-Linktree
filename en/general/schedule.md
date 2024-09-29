<script setup lang="ts">
import Website from '../../src/components/Website.vue';
import { schedule } from '../../src/data/de/general/schedule';
</script>

# Timetable

Timetables and semester plans.

<Website
  v-for="website in schedule"
  :body="website.body"
  :header="website.header"
  :links="website.links"
/>
