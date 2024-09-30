<script setup lang="ts">
import CardList from '../src/components/CardList.vue';
import { schedule } from '../src/data/de/general/schedule';
</script>

# Stundenplan

Stunden- und Semesterpläne.

<CardList :sites="schedule" />
