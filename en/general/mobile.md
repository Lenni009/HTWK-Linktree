<script setup lang="ts">
import CardList from '../../src/components/CardList.vue';
import { mobileApps } from '../../src/data/en/general/mobile';
</script>

# Mobile Apps

Apps for smartphone and tablet.

<CardList :sites="mobileApps" />
