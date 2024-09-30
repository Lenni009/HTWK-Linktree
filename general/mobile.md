<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { mobileApps } from '../src/data/de/general/mobile';
</script>

# Mobile Apps

Apps für Smartphone und Tablet.

<CardList :sites="mobileApps" />
